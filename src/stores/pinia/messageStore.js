import { defineStore } from "pinia";

export const useMessageStore = defineStore('messages', {
  state: () => ({
    msgs: [],
    chatId: 0,
    chatName: ''
  }),
  actions: {
    setMessages(values, chatId, chatName) {
      this.msgs = values;
      this.msgs = this.msgs.reverse()
      this.chatId = chatId;
      this.chatName = chatName;
    },
    addMessages(values) {
      this.msgs = values.reverse().concat(this.msgs);
    },
    addMessage(message){
      this.msgs.unshift(message)
    },
    clear(){
      this.msgs = []
      this.chatId = 0
      this.chatName = ""
    }
  }
})
