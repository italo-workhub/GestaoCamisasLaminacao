package br.com.camisalaminacao.service;

import br.com.camisalaminacao.model.Camisa;
import br.com.camisalaminacao.repository.CamisaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CamisaService {

    @Autowired
    private CamisaRepository repository;

    public Camisa adicionarCamisa(Camisa camisa) {
        return repository.save(camisa);
    }

    public List<Camisa> listarCamisas(){
        return repository.findAll();
    }

    public Camisa buscarPorId(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException ("Camisa não encontrada com o ID: " + id));
    }

    public Camisa atualizarCamisa(Camisa camisa) {

        Camisa camisaExistente = buscarPorId(camisa.getId());
        camisaExistente.setLargura(camisa.getLargura());
        camisaExistente.setDiametro(camisa.getDiametro());
        camisaExistente.setEndereco(camisa.getEndereco());
        camisaExistente.setEstado(camisa.getEstado());

        return repository.save(camisa);
    }

    public void deletarCamisa(Long id) {
        repository.deleteById(id);
    }

    }
