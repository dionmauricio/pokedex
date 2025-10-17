import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

interface Pokemon {
  name: string;
  resource_uri: string;
  number: number;
}

interface PokeListResponse {
  created: string,
  modified: string,
  name: string,
  pokemon: Pokemon[],
  resource_uri: string
}

@Injectable({
  providedIn: 'root'
})
export class PokemonApi {

  private url = '//dev.treinaweb.com.br/pokeapi'
  pokemonList: Pokemon[] = []

  constructor(private http: HttpClient) {

  }

  listaAll() {
    this.http.get<PokeListResponse>(`${this.url}/pokedex/1`)
      .subscribe(response => {
        response.pokemon.forEach(pokemon => {
          pokemon.number = this.getNumberFromUrl(pokemon.resource_uri);
        })
        this.pokemonList = this.sortPokemon(response.pokemon).filter(pokemon => pokemon.number < 1000);
      });
  }

  private getNumberFromUrl(url: string) {
    return parseInt(url.replace(/.*\/(\d+)\/$/, '$1'));
  }

  private sortPokemon(pokemonList: Pokemon[]): Pokemon[] {
    return pokemonList.sort((a, b) => {
      return (a.number > b.number ? 1 : -1);
    })
  }
}
