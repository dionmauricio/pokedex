import { PokemonApi } from './../../services/pokemon-api';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  imports: [CommonModule, FormsModule],
  styleUrl: './list.scss'
})
export class List {
  nameFilter: string = '';
  selectedPokemon: any = null;

  constructor(private pokemonapi: PokemonApi) {

  }

  ngOnInit() {
    this.pokemonapi.listaAll();
  }

  selectPokemon(pokemon: any) {
    this.selectedPokemon = pokemon;
  }

  get pokemonSprite() {
    const number = ('000' + this.selectedPokemon.number).slice(-3);
    return `//serebii.net/sunmoon/pokemon/${number}.png`;
  }

  get pokemonList() {
    return this.pokemonapi.pokemonList.filter(pokemon => {
      return pokemon.name.toLowerCase().indexOf(this.nameFilter.toLowerCase()) !== -1;
    })
  }
}
