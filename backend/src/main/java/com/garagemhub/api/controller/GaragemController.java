package com.garagemhub.api.controller;

import com.garagemhub.api.model.Garagem;
import com.garagemhub.api.repository.GaragemRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/garagens")
public class GaragemController {

    private final GaragemRepository garagemRepository;

    public GaragemController(GaragemRepository garagemRepository) {
        this.garagemRepository = garagemRepository;
    }

    @GetMapping
    public List<Garagem> listar() {
        return garagemRepository.findAll();
    }

    @GetMapping("/{id}")
    public Garagem buscar(@PathVariable Long id) {
        return garagemRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Garagem não encontrada"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Garagem criar(@RequestBody Garagem garagem) {
        return garagemRepository.save(garagem);
    }
}
