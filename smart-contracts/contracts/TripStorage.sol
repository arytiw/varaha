// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract TripStorage {
    struct Trip {
        string uuid;
        string cid;
        string tripId;
        address owner;
    }

    mapping(string => Trip) private trips;

    event TripCreated(
        string uuid,
        string cid,
        string tripId,
        address owner
    );

    function createTrip(
        string memory _uuid,
        string memory _cid,
        string memory _tripId
    ) public {
        require(bytes(trips[_uuid].uuid).length == 0, "Trip already exists");

        trips[_uuid] = Trip(_uuid, _cid, _tripId, msg.sender);

        emit TripCreated(_uuid, _cid, _tripId, msg.sender);
    }

    function getTrip(string memory _uuid)
        public
        view
        returns (string memory, string memory, string memory, address)
    {
        require(bytes(trips[_uuid].uuid).length != 0, "Trip does not exist");
        Trip memory trip = trips[_uuid];
        return (trip.uuid, trip.cid, trip.tripId, trip.owner);
    }
}
