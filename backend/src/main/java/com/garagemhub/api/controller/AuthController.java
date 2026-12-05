package com.garagemhub.api.controller;

import com.garagemhub.api.model.Usuario;
import com.garagemhub.api.repository.UsuarioRepository;
import com.garagemhub.api.security.JwtService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/auth")
@Tag(name = "Autenticação JWT", description = "Endpoints públicos para registro e login com geração de token JWT")
public class AuthController {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public record RegisterRequest(String nome, String email, String senha) {}
    public record LoginRequest(String email, String senha) {}
    public record AuthResponse(String token, String tipo, String nome, String email, String role) {}

    public AuthController(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService
    ) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Registrar novo usuário", description = "Cria um usuário e retorna o token JWT de acesso")
    public AuthResponse register(@RequestBody RegisterRequest req) {
        if (req.email() == null || req.email().isBlank() || req.senha() == null || req.senha().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "E-mail e senha são obrigatórios");
        }
        String emailNormalizado = req.email().trim().toLowerCase();
        if (usuarioRepository.existsByEmail(emailNormalizado)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "E-mail já cadastrado");
        }

        String nome = (req.nome() == null || req.nome().isBlank()) ? "Usuário" : req.nome().trim();
        Usuario usuario = new Usuario(
                nome,
                emailNormalizado,
                passwordEncoder.encode(req.senha()),
                "ROLE_USER"
        );
        usuarioRepository.save(usuario);

        String token = jwtService.gerarToken(usuario.getEmail(), usuario.getNome(), usuario.getRole());
        return new AuthResponse(token, "Bearer", usuario.getNome(), usuario.getEmail(), usuario.getRole());
    }

    @PostMapping("/login")
    @Operation(summary = "Autenticar usuário", description = "Valida credenciais e retorna o token JWT")
    public AuthResponse login(@RequestBody LoginRequest req) {
        if (req.email() == null || req.senha() == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciais inválidas");
        }
        Usuario usuario = usuarioRepository.findByEmail(req.email().trim().toLowerCase())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "E-mail ou senha inválidos"));

        if (!passwordEncoder.matches(req.senha(), usuario.getSenha())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "E-mail ou senha inválidos");
        }

        String token = jwtService.gerarToken(usuario.getEmail(), usuario.getNome(), usuario.getRole());
        return new AuthResponse(token, "Bearer", usuario.getNome(), usuario.getEmail(), usuario.getRole());
    }

    @GetMapping("/status")
    @Operation(summary = "Status da autenticação")
    public Map<String, String> status() {
        return Map.of("status", "auth-ok");
    }
}
