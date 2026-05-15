package com.mysurupaws.mysuru_paws_backend.controller;

import com.mysurupaws.mysuru_paws_backend.model.Pet;
import com.mysurupaws.mysuru_paws_backend.repository.PetRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pets")
@CrossOrigin("*")
public class PetController {

    @Autowired
    private PetRepository petRepository;

    @PostMapping
    public Pet addPet(@RequestBody Pet pet) {
        return petRepository.save(pet);
    }

    @GetMapping
    public List<Pet> getAllPets() {
        return petRepository.findAll();
    }

    @DeleteMapping("/{id}")
    public void deletePet(@PathVariable Long id) {
        petRepository.deleteById(id);
    }

    @PutMapping("/{id}")
    public Pet updatePet(@PathVariable Long id, @RequestBody Pet updatedPet) {

        Pet pet = petRepository.findById(id).orElseThrow();

        pet.setName(updatedPet.getName());
        pet.setBreed(updatedPet.getBreed());
        pet.setAge(updatedPet.getAge());
        pet.setImageUrl(updatedPet.getImageUrl());

        return petRepository.save(pet);
    }
}