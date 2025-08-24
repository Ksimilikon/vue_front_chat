<template>
    <div class="">
        <div v-show="showNotFound" class="flex fcenter-col fcol">
            <p class="cursor-def">Пока нет переписок</p>
            <SearchInput class=""/>
        </div>
        <div v-for="el in elements" class="">
            <ChatPlain :id="el.ID" :name="el.Name" />
        </div>
    </div>
</template>
<script setup>
import { onMounted, ref, watch } from 'vue';
import SearchInput from '../items/SearchInput.vue';
import http from '@/http';
import ChatPlain from '../items/ChatPlain.vue';


const elements = ref([]);
const showNotFound = ref(false);

async function getConversations() {
    const response = await http.get('/user/chats');
    if (Object.keys(response.data).length !== 0){
        elements.value = response.data.chats;
        showNotFound.value = elements.value.length < 1;
    }
    console.log(elements.value);
    console.log("CHATS GET")
    console.log(response.data)
}
watch(elements.value, async ()=>{
    showNotFound.value = elements.value.length < 1;
});
onMounted(async ()=>{
    await getConversations();
});
</script>
