package com.trip.Trip_Mircroservice.Config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.web3j.crypto.Credentials;
import org.web3j.protocol.Web3j;
import org.web3j.protocol.http.HttpService;
import org.web3j.tx.gas.DefaultGasProvider;

@Configuration
public class Web3Config {

    
    @Value("${blockchain.rpc.url:http://127.0.0.1:8545}")
    private String rpcUrl;

    @Bean
    public Web3j web3j() {
        // The false disables ENS resolution
        return Web3j.build(new HttpService(rpcUrl, false));
    }

    @Value("${blockchain.private.key}")
    private String privateKey;

    @Value("${blockchain.contract.address}")
    private String contractAddress;

    

    @Bean
    public Credentials credentials() {
        return Credentials.create(privateKey);
    }

    @Bean
    public String contractAddress() {
        return contractAddress;
    }
}
