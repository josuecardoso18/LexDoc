package br.com.lexapp.api.repository;
import br.com.lexapp.api.model.Cliente; import org.springframework.data.jpa.repository.JpaRepository; import java.util.List;
public interface ClienteRepository extends JpaRepository<Cliente,Long>{ List<Cliente> findByNomeContainingIgnoreCaseAndAtivoTrue(String nome); List<Cliente> findByAtivoTrueOrderByNomeAsc(); }
