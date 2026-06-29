package br.com.lexapp.api.controller;
import br.com.lexapp.api.dto.LoginRequest; import br.com.lexapp.api.repository.AdvogadoRepository; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.Map;
@RestController @RequestMapping("/api/auth")
public class AuthController { private final AdvogadoRepository repo; public AuthController(AdvogadoRepository repo){this.repo=repo;}
 @PostMapping("/login") public ResponseEntity<?> login(@RequestBody LoginRequest req){ return repo.findByEmailAndSenha(req.email(), req.senha()).<ResponseEntity<?>>map(a -> ResponseEntity.ok(Map.of("id",a.getId(),"nome",a.getNome(),"email",a.getEmail(),"token","dev-token"))).orElseGet(() -> ResponseEntity.status(401).body(Map.of("erro","Email ou senha inválidos"))); }
}
