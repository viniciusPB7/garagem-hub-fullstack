package com.garagemhub.api.controller;

import com.garagemhub.api.model.Garagem;
import com.garagemhub.api.repository.GaragemRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/garagens")
@Tag(name = "Garagens", description = "Gerenciamento de garagens (requer token JWT)")
@SecurityRequirement(name = "bearerAuth")
public class GaragemController {

    private final GaragemRepository garagemRepository;

    public GaragemController(GaragemRepository garagemRepository) {
        this.garagemRepository = garagemRepository;
    }

    @GetMapping
    @Operation(summary = "Listar garagens")
    public List<Garagem> listar() {
        return garagemRepository.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar garagem por ID")
    public Garagem buscar(@PathVariable Long id) {
        return garagemRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Garagem não encontrada"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cadastrar garagem")
    public Garagem criar(@RequestBody Garagem garagem) {
        return garagemRepository.save(garagem);
    }
}
