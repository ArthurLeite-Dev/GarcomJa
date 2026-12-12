import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { TipoUsuario, Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario.service';
import { EstabelecimentoService } from '../../services/estabelecimento.service';
import { GarcomService } from '../../services/garcom.service';
import { AuthService } from '../../services/auth.service';
import { PainelMarcaComponent } from '../../components/painel-marca/painel-marca.component';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PainelMarcaComponent],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent implements OnInit {
  tipo: TipoUsuario = 'estabelecimento';

  nome = '';
  responsavel = '';
  email = '';
  telefone = '';
  senha = '';
  confirmarSenha = '';
  aceitouTermos = false;

  erro: string | null = null;
  /** Mensagem de erro de cada campo, mostrada embaixo do próprio campo. */
  errosCampo: Record<string, string> = {};
  sucesso = false;
  salvando = false;

  private erroApi = 'Não foi possível conectar à API. O JSON-Server está rodando (npm run api)?';

  constructor(
    private usuarioService: UsuarioService,
    private estabelecimentoService: EstabelecimentoService,
    private garcomService: GarcomService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // Quem já está logado não precisa criar conta: vai direto para o início.
    if (this.auth.estaLogado()) {
      this.router.navigate(['/inicio']);
    }
  }

  escolherTipo(tipo: TipoUsuario) {
    this.tipo = tipo;
    this.erro = null;
    this.errosCampo = {};
  }

  /** Formata o telefone enquanto a pessoa digita: (31) 99999-0000 ou (31) 3333-4455. */
  formatarTelefone(evento: Event) {
    const campo = evento.target as HTMLInputElement;
    const d = (campo.value || '').replace(/\D/g, '').slice(0, 11);
    let formatado = d;
    if (d.length > 2) {
      const meio = d.length > 10 ? 7 : 6;
      formatado = `(${d.slice(0, 2)}) ${d.slice(2, meio)}${d.length > meio ? '-' + d.slice(meio) : ''}`;
    } else if (d.length > 0) {
      formatado = `(${d}`;
    }
    this.telefone = formatado;
    campo.value = formatado;
  }

  cadastrar() {
    this.erro = null;
    this.errosCampo = this.validar();
    if (Object.keys(this.errosCampo).length > 0) {
      this.erro = 'Corrija os campos destacados.';
      return;
    }

    this.salvando = true;
    const email = this.email.trim().toLowerCase();

    this.usuarioService.buscarPorEmail(email).subscribe({
      next: (existentes) => {
        if (existentes.length > 0) {
          this.errosCampo = { email: 'Já existe uma conta com este e-mail.' };
          this.falhar('Já existe uma conta com este e-mail.');
          return;
        }
        this.gravarUsuario(email);
      },
      error: () => this.falhar(this.erroApi)
    });
  }

  private validar(): Record<string, string> {
    const erros: Record<string, string> = {};
    const nome = this.nome.trim();
    if (!nome) {
      erros['nome'] = this.tipo === 'estabelecimento'
        ? 'Informe o nome do estabelecimento.'
        : 'Informe seu nome completo.';
    } else if (nome.length < 3) {
      erros['nome'] = 'O nome precisa ter pelo menos 3 letras.';
    } else if (this.tipo === 'garcom' && nome.split(/\s+/).length < 2) {
      erros['nome'] = 'Informe nome e sobrenome.';
    }
    if (this.tipo === 'estabelecimento') {
      const responsavel = this.responsavel.trim();
      if (!responsavel) {
        erros['responsavel'] = 'Informe o nome do responsável.';
      } else if (responsavel.length < 3) {
        erros['responsavel'] = 'O nome precisa ter pelo menos 3 letras.';
      }
    }
    if (!this.email.trim()) {
      erros['email'] = 'Informe o e-mail.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(this.email.trim())) {
      erros['email'] = 'Informe um e-mail válido (ex.: nome@exemplo.com).';
    }
    const digitos = this.telefone.replace(/\D/g, '');
    if (!digitos) {
      erros['telefone'] = 'Informe o telefone.';
    } else if (digitos.length < 10 || digitos.length > 11) {
      erros['telefone'] = 'Informe o telefone com DDD, ex.: (31) 99999-0000.';
    }
    if (!this.senha) {
      erros['senha'] = 'Informe uma senha.';
    } else if (this.senha.length < 8) {
      erros['senha'] = 'A senha precisa ter no mínimo 8 caracteres.';
    } else if (/^\s+$/.test(this.senha)) {
      erros['senha'] = 'A senha não pode ter só espaços.';
    }
    if (!this.confirmarSenha) {
      erros['confirmarSenha'] = 'Repita a senha.';
    } else if (this.senha !== this.confirmarSenha) {
      erros['confirmarSenha'] = 'A confirmação não é igual à senha.';
    }
    if (!this.aceitouTermos) {
      erros['termos'] = 'É preciso aceitar os Termos de Uso e a Política de Privacidade.';
    }
    return erros;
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
    const requisicao: Observable<unknown> = this.tipo === 'estabelecimento'
      ? this.estabelecimentoService.criar({
          usuarioId: usuarioCriado.id!,
          nomeComercial: this.nome.trim(),
          responsavel: this.responsavel.trim(),
          telefone: this.telefone.trim()
        })
      : this.garcomService.criar({
          usuarioId: usuarioCriado.id!,
          nome: this.nome.trim(),
          telefone: this.telefone.trim()
        });

    requisicao.subscribe({
      next: () => this.concluir(),
      error: () => this.desfazerUsuario(usuarioCriado)
    });
  }

  /** Se o perfil não foi gravado, apaga o usuário recém-criado para não ficar uma conta pela metade. */
  private desfazerUsuario(usuarioCriado: Usuario) {
    const mensagem = 'Não foi possível concluir o cadastro. Nenhuma conta foi criada, tente de novo.';
    this.usuarioService.excluir(usuarioCriado.id!).subscribe({
      next: () => this.falhar(mensagem),
      error: () => this.falhar(mensagem)
    });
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
