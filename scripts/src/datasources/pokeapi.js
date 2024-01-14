import { RESTDataSource } from 'apollo-datasource-rest';

class PokemonAPI extends RESTDataSource {
  constructor() {
    super()
    this.baseURL = 'https://pokeapi.co/api/v2/'
  }

  async getPokemon(id) {
    return this.get(`pokemon/${id}`)
  }
}

export default PokemonAPI
