const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TripStorage", function () {
  async function deployTripStorageFixture() {
    const [owner, otherAccount] = await ethers.getSigners();

    const TripStorage = await ethers.getContractFactory("TripStorage");
    const tripStorage = await TripStorage.deploy();

    return { tripStorage, owner, otherAccount };
  }

  it("Should create a new trip", async function () {
    const { tripStorage, owner } = await deployTripStorageFixture();

    const uuid = "123e4567-e89b-12d3-a456-426614174000";
    const cid = "Qmabcdef1234567890";
    const tripId = "TRIP001";

    await expect(tripStorage.createTrip(uuid, cid, tripId))
      .to.emit(tripStorage, "TripCreated")
      .withArgs(uuid, cid, tripId, owner.address);

    const trip = await tripStorage.getTrip(uuid);
    expect(trip[0]).to.equal(uuid);
    expect(trip[1]).to.equal(cid);
    expect(trip[2]).to.equal(tripId);
    expect(trip[3]).to.equal(owner.address);
  });

  it("Should fail when getting non-existing trip", async function () {
    const { tripStorage } = await deployTripStorageFixture();

    await expect(tripStorage.getTrip("non-existent-uuid")).to.be.revertedWith(
      "Trip does not exist"
    );
  });
});
