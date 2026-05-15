
package com.mysurupaws.mysuru_paws_backend.repository;

import com.mysurupaws.mysuru_paws_backend.model.Pet;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PetRepository extends JpaRepository<Pet, Long> {

}