package br.com.camisalaminacao.controller;

import br.com.camisalaminacao.model.Camisa;
import br.com.camisalaminacao.service.CamisaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/camisas")
public class CamisaController {

@Autowired
private CamisaService camisaService;

/// ADICIONAR CAMISA POST
@PostMapping
    public Camisa adicionarCamisa(@RequestBody Camisa camisa ) {
    return camisaService.adicionarCamisa(camisa);
}

/// LISTAR CAMISAS GET
@GetMapping
public List<Camisa> listarCamisas() {
    return camisaService.listarCamisas();
}

/// BUSCAR POR ID
@GetMapping("/{id}")
public Camisa buscarPorId(@PathVariable Long id){
    return camisaService.buscarPorId(id);
}

/// ATUALIZAR CAMISA PUT
@PutMapping("/{id}")
    public void atualizarCamisa(@PathVariable Long id, @RequestBody Camisa camisa) {
    camisa.setId(id);
    camisaService.atualizarCamisa(camisa);
}

/// DELETAR CAMISA DELETE
@DeleteMapping("/{id}")
public void deletarCamisa(@PathVariable Long id) {
    camisaService.deletarCamisa(id);
}

}