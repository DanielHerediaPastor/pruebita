export type InfoT = {
    count: number,
    next: string | null,
    previous: string | null
};

export type PeopleT = {
    name: string,
    height: string,
    mass: string,
    hair_color: string,
    skin_color: string,
    eye_color: string,
    birth_year: string,
    gender: string,

    homeworld: string,

    films: string[],
    species: string[],
    vehicles: string[],
    starships: string[],

    created: string,
    edited: string,
    url: string
};

export type PlanetsT = {
    name: string,
    climate: string,
    terrain: string,
    population: string,
    gravity: string,

    residents: string[],
    films: string[],

    created: string,
    edited: string,
    url: string
};

export type FilmsT = {
    title: string,
    episode_id: number,
    opening_crawl: string,
    director: string,
    producer: string,
    release_date: string,

    characters: string[],
    planets: string[],
    starships: string[],
    vehicles: string[],
    species: string[],

    created: string,
    edited: string,
    url: string
};

export type SpeciesT = {
    name: string,
    classification: string,
    designation: string,
    average_height: string,
    skin_colors: string,
    hair_colors: string,
    eye_colors: string,
    average_lifespan: string,
    language: string,

    people: string[],
    films: string[],

    created: string,
    edited: string,
    url: string
};

export type VehiclesT = {
    name: string,
    model: string,
    manufacturer: string,
    cost_in_credits: string,
    length: string,
    crew: string,
    passengers: string,
    vehicle_class: string,

    pilots: string[],
    films: string[],

    created: string,
    edited: string,
    url: string
};

export type StarshipsT = {
    name: string,
    model: string,
    manufacturer: string,
    cost_in_credits: string,
    length: string,
    crew: string,
    passengers: string,
    starship_class: string,

    pilots: string[],
    films: string[],

    created: string,
    edited: string,
    url: string
};

export type ResultPeopleT = {
    count: number,
    next: string | null,
    previous: string | null,
    results: PeopleT[]
};

export type ResultPlanetsT = {
    count: number,
    next: string | null,
    previous: string | null,
    results: PlanetsT[]
};

export type ResultFilmsT = {
    count: number,
    next: string | null,
    previous: string | null,
    results: FilmsT[]
};

export type ResultSpeciesT = {
    count: number,
    next: string | null,
    previous: string | null,
    results: SpeciesT[]
};

export type ResultVehiclesT = {
    count: number,
    next: string | null,
    previous: string | null,
    results: VehiclesT[]
};

export type ResultStarshipsT = {
    count: number,
    next: string | null,
    previous: string | null,
    results: StarshipsT[]
};