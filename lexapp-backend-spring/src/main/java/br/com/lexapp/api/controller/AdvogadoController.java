package br.com.lexapp.api.controller;
import br.com.lexapp.api.model.Advogado; import br.com.lexapp.api.repository.AdvogadoRepository; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/advogados")
public class AdvogadoController { private final AdvogadoRepository repo; public AdvogadoController(AdvogadoRepository repo){this.repo=repo;}
 @PostMapping public ResponseEntity<?> criar(@RequestBody Advogado a){ if(repo.existsByEmail(a.getEmail())) return ResponseEntity.badRequest().body(Map.of("erro","E-mail já cadastrado")); return ResponseEntity.status(201).body(repo.save(a)); }
 @GetMapping public List<Advogado> listar(){ return repo.findAll(); }
 @GetMapping("/{id}") public ResponseEntity<Advogado> buscar(@PathVariable Long id){ return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build()); }
}
