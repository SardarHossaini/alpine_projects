document.addEventListener("alpine:init", () => {
  Alpine.data("weather_app", () => ({
    favorite_list: [],
    city: "",
    weather: null,
    error: "",

    init() {
      const stored = localStorage.getItem("favorites");
      if (stored) {
        this.favorite_list = JSON.parse(stored);
      }
    },

    async getWeather() {
      if (!this.city) {
        this.error = "Please enter a city!";
        this.weather = null;
        return;
      }
      this.error = "";
      try {
        const res = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=776a049e734845a7b4184451252509&q=${this.city}&aqi=no`
        );
        if (!res.ok) throw new Error("City not found!");
        this.weather = await res.json();
      } catch (err) {
        this.error = err.message;
        this.weather = null;
      }
    },

    toggleFavorite(city) {
      if (this.favorite_list.includes(city)) {
        this.favorite_list = this.favorite_list.filter((c) => c !== city);
      } else {
        this.favorite_list.push(city);
      }
      this.saveFavorites();
    },

    async getFavorite(fav) {
      try {
        const res = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=776a049e734845a7b4184451252509&q=${fav}&aqi=no`
        );
        if (!res.ok) throw new Error("City not found!");
        this.weather = await res.json();
      } catch (err) {
        this.error = err.message;
      }
    },

    removeFavorite(city) {
      this.favorite_list = this.favorite_list.filter((c) => c !== city);
      this.saveFavorites();
    },

    saveFavorites() {
      localStorage.setItem("favorites", JSON.stringify(this.favorite_list));
    },
  }));
});
