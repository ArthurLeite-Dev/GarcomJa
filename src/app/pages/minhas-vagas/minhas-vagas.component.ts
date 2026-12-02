import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Vaga } from '../../models/vaga';
import { VagaService } from '../../services/vaga.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-minhas-vagas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './minhas-vagas.component.html',
  styleUrls: ['./minhas-vagas.component.css']
})
export class MinhasVagasComponent implements OnInit {
  vagas: Vaga[] = [];

  constructor(private vagaService: VagaService, private auth: AuthService) {}

  ngOnInit() {
    if (!this.auth.protegerPagina('estabelecimento')) {
      return;
    }
    this.carregar();
  }

  carregar() {
    const sessao = this.auth.sessao();
    if (!sessao) {
      return;
    }
    this.vagaService.listarPorEstabelecimento(sessao.perfilId).subscribe((dados) => {
      this.vagas = dados;
    });
  }
}
