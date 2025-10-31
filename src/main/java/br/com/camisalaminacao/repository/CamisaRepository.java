package br.com.camisalaminacao.repository;

import br.com.camisalaminacao.model.Camisa;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CamisaRepository extends JpaRepository<Camisa, Long> {

}
