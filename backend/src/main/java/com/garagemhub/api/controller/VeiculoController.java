package com.garagemhub.api.controller;

import com.garagemhub.api.model.Veiculo;
import com.garagemhub.api.service.VeiculoService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/veiculos")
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
    public List<Veiculo> listar() {
        return veiculoService.listarTodos();
    }

    @GetMapping("/{id}")
    public Veiculo buscar(@PathVariable Long id) {
        return veiculoService.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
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
    public void deletar(@PathVariable Long id) {
        veiculoService.deletar(id);
    }
}
