export interface ForecastDto {
    list:    ListItem[];
    city:    City;
}

export interface City {
    id:         number;
    name:       string;

}

export interface Coord {
    lat: number;
    lon: number;
}

export interface ListItem {
    dt:         number;
    main:       Main;
    weather:    Weather[];
}

export interface Main {
    temp:       number;
    temp_min:   number;
    temp_max:   number;
    humidity:   number;
}


export interface Weather {
    icon:        string;
    description: string;
}

