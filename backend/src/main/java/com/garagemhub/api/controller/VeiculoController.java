package com.garagemhub.api.controller;

import com.garagemhub.api.model.Veiculo;
import com.garagemhub.api.service.VeiculoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/veiculos")
@Tag(name = "Veículos", description = "CRUD completo de veículos vinculados a garagens (requer token JWT)")
@SecurityRequirement(name = "bearerAuth")
public class VeiculoController {

    private final VeiculoService veiculoService;

    public record VeiculoRequest(
            String marca,
            String modelo,
            Integer ano,
            String placa,
            BigDecimal preco,
            String status,
            Long garagemId
    ) {}

    public VeiculoController(VeiculoService veiculoService) {
        this.veiculoService = veiculoService;
    }

    @GetMapping
    @Operation(summary = "Listar todos os veículos")
    public List<Veiculo> listar() {
        return veiculoService.listarTodos();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar veículo por ID")
    public Veiculo buscar(@PathVariable Long id) {
        return veiculoService.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cadastrar novo veículo")
    public Veiculo criar(@RequestBody VeiculoRequest req) {
        Veiculo v = new Veiculo();
        v.setMarca(req.marca());
        v.setModelo(req.modelo());
        v.setAno(req.ano());
        v.setPlaca(req.placa());
        v.setPreco(req.preco());
        v.setStatus(req.status());
        return veiculoService.criar(v, req.garagemId());
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualizar veículo existente")
    public Veiculo atualizar(@PathVariable Long id, @RequestBody VeiculoRequest req) {
        Veiculo v = new Veiculo();
        v.setMarca(req.marca());
        v.setModelo(req.modelo());
        v.setAno(req.ano());
        v.setPlaca(req.placa());
        v.setPreco(req.preco());
        v.setStatus(req.status());
        return veiculoService.atualizar(id, v, req.garagemId());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Remover veículo")
    public void deletar(@PathVariable Long id) {
        veiculoService.deletar(id);
    }
}
