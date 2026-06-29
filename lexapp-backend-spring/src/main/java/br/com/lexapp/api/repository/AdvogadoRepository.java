package br.com.lexapp.api.repository;
import br.com.lexapp.api.model.Advogado; import org.springframework.data.jpa.repository.JpaRepository; import java.util.Optional;
public interface AdvogadoRepository extends JpaRepository<Advogado,Long>{ Optional<Advogado> findByEmailAndSenha(String email,String senha); boolean existsByEmail(String email); }
