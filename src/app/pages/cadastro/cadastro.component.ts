import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TipoUsuario, Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario.service';
import { EstabelecimentoService } from '../../services/estabelecimento.service';
import { GarcomService } from '../../services/garcom.service';
import { PainelMarcaComponent } from '../../components/painel-marca/painel-marca.component';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PainelMarcaComponent],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent {
  tipo: TipoUsuario = 'estabelecimento';

  nome = '';
  responsavel = '';
  email = '';
  telefone = '';
  senha = '';
  confirmarSenha = '';
  aceitouTermos = false;

  erro: string | null = null;
  sucesso = false;
  salvando = false;

  private erroApi = 'Não foi possível conectar à API. O JSON-Server está rodando (npm run api)?';

  constructor(
    private usuarioService: UsuarioService,
    private estabelecimentoService: EstabelecimentoService,
    private garcomService: GarcomService,
    private router: Router
  ) {}

  escolherTipo(tipo: TipoUsuario) {
    this.tipo = tipo;
    this.erro = null;
  }

  cadastrar() {
    this.erro = this.validar();
    if (this.erro) {
      return;
    }

    this.salvando = true;
    const email = this.email.trim().toLowerCase();

    this.usuarioService.buscarPorEmail(email).subscribe({
      next: (existentes) => {
        if (existentes.length > 0) {
          this.falhar('Já existe uma conta com este e-mail.');
          return;
        }
        this.gravarUsuario(email);
      },
      error: () => this.falhar(this.erroApi)
    });
  }

  private validar(): string | null {
    if (!this.nome.trim()) {
      return this.tipo === 'estabelecimento'
        ? 'Informe o nome do estabelecimento.'
        : 'Informe seu nome completo.';
    }
    if (this.tipo === 'estabelecimento' && !this.responsavel.trim()) {
      return 'Informe o nome do responsável.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())) {
      return 'Informe um e-mail válido.';
    }
    if (!this.telefone.trim()) {
      return 'Informe o telefone.';
    }
    if (this.senha.length < 8) {
      return 'A senha precisa ter no mínimo 8 caracteres.';
    }
    if (this.senha !== this.confirmarSenha) {
      return 'A confirmação de senha não é igual à senha.';
    }
    if (!this.aceitouTermos) {
      return 'É preciso aceitar os Termos de Uso e a Política de Privacidade.';
    }
    return null;
  }

  private gravarUsuario(email: string) {
    const novoUsuario: Usuario = {
      nome: this.nome.trim(),
      email: email,
      senha: this.senha,
      tipo: this.tipo
    };

    this.usuarioService.criar(novoUsuario).subscribe({
      next: (usuarioCriado) => this.gravarPerfil(usuarioCriado),
      error: () => this.falhar(this.erroApi)
    });
  }

  private gravarPerfil(usuarioCriado: Usuario) {
    if (this.tipo === 'estabelecimento') {
      this.estabelecimentoService.criar({
        usuarioId: usuarioCriado.id!,
        nomeComercial: this.nome.trim(),
        responsavel: this.responsavel.trim(),
        telefone: this.telefone.trim()
      }).subscribe({
        next: () => this.concluir(),
        error: () => this.falhar(this.erroApi)
      });
    } else {
      this.garcomService.criar({
        usuarioId: usuarioCriado.id!,
        nome: this.nome.trim(),
        telefone: this.telefone.trim()
      }).subscribe({
        next: () => this.concluir(),
        error: () => this.falhar(this.erroApi)
      });
    }
  }

  private concluir() {
    this.salvando = false;
    this.sucesso = true;
    setTimeout(() => this.router.navigate(['/login']), 1800);
  }

  private falhar(mensagem: string) {
    this.salvando = false;
    this.erro = mensagem;
  }
}
