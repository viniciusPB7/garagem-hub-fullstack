package com.garagemhub.api.service;

import com.garagemhub.api.model.Garagem;
import com.garagemhub.api.model.Veiculo;
import com.garagemhub.api.repository.GaragemRepository;
import com.garagemhub.api.repository.VeiculoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class VeiculoService {

    private final VeiculoRepository veiculoRepository;
    private final GaragemRepository garagemRepository;

    public VeiculoService(VeiculoRepository veiculoRepository, GaragemRepository garagemRepository) {
        this.veiculoRepository = veiculoRepository;
        this.garagemRepository = garagemRepository;
    }

    public List<Veiculo> listarTodos() {
        return veiculoRepository.findAll();
    }

    public Veiculo buscarPorId(Long id) {
        return veiculoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Veículo não encontrado"));
    }

    public Veiculo criar(Veiculo veiculo, Long garagemId) {
        Garagem garagem = garagemRepository.findById(garagemId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Garagem não encontrada"));
        veiculo.setGaragem(garagem);
        if (veiculo.getStatus() == null || veiculo.getStatus().isBlank()) {
            veiculo.setStatus("DISPONIVEL");
        }
        return veiculoRepository.save(veiculo);
    }

    public Veiculo atualizar(Long id, Veiculo dados, Long garagemId) {
        Veiculo existente = buscarPorId(id);
        Garagem garagem = garagemRepository.findById(garagemId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Garagem não encontrada"));

        existente.setMarca(dados.getMarca());
        existente.setModelo(dados.getModelo());
        existente.setAno(dados.getAno());
        existente.setPlaca(dados.getPlaca());
        existente.setPreco(dados.getPreco());
        existente.setStatus(dados.getStatus());
        existente.setGaragem(garagem);

        return veiculoRepository.save(existente);
    }

    public void deletar(Long id) {
        Veiculo existente = buscarPorId(id);
        veiculoRepository.delete(existente);
    }
}
