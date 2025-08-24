import { defineStore } from "pinia";

export const useUserStore = defineStore('user', {
  state: () => ({
    id: 0,
    name: "",
    email: "",
  }),
  actions: {
    set(userId, name, email){
        this.id = userId
        this.name = name
        this.email = email
    },
    clear(){
        this.id = 0
        this.name = ""
        this.email = ""
    },
  }
})