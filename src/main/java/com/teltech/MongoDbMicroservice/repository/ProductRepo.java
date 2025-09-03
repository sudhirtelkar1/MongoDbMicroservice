package com.teltech.MongoDbMicroservice.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.teltech.MongoDbMicroservice.model.Product;

import com.teltech.MongoDbMicroservice.model.Product;

@Repository
public interface ProductRepo extends MongoRepository<Product, String> {
    // Custom query methods can be defined here if needed
}



