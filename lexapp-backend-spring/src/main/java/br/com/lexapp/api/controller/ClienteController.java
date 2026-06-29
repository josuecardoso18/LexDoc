package br.com.lexapp.api.controller;
import br.com.lexapp.api.model.Cliente; import br.com.lexapp.api.repository.ClienteRepository; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/clientes")
public class ClienteController { private final ClienteRepository repo; public ClienteController(ClienteRepository repo){this.repo=repo;}
 @GetMapping public List<Cliente> listar(@RequestParam(required=false) String busca){ if(busca!=null && !busca.isBlank()) return repo.findByNomeContainingIgnoreCaseAndAtivoTrue(busca); return repo.findByAtivoTrueOrderByNomeAsc(); }
 @PostMapping public ResponseEntity<Cliente> criar(@RequestBody Cliente c){ return ResponseEntity.status(201).body(repo.save(c)); }
 @GetMapping("/{id}") public ResponseEntity<Cliente> buscar(@PathVariable Long id){ return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build()); }
 @PutMapping("/{id}") public ResponseEntity<Cliente> atualizar(@PathVariable Long id,@RequestBody Cliente dados){ return repo.findById(id).map(c->{ dados.setId(id); return ResponseEntity.ok(repo.save(dados)); }).orElse(ResponseEntity.notFound().build()); }
 @DeleteMapping("/{id}") public ResponseEntity<?> desativar(@PathVariable Long id){ return repo.findById(id).map(c->{ c.setAtivo(false); repo.save(c); return ResponseEntity.noContent().build(); }).orElse(ResponseEntity.notFound().build()); }
}
