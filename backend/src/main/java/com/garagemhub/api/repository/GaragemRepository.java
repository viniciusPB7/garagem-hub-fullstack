package com.garagemhub.api.repository;

import com.garagemhub.api.model.Garagem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GaragemRepository extends JpaRepository<Garagem, Long> {
}
