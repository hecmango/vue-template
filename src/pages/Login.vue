<template>
    <div class="flex items-center justify-center min-h-screen bg-blue-primary p-4">
        <div class="bg-gray-900 p-4 grid grid-cols-1 sm:grid-cols-2 w-full gap-8">
            <div class="hidden sm:flex flex-col justify-center items-end p-10">
                <h1
                    class="move-in-left sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight text-center">
                    Curso de <span class="text-blue-secondary">cocina</span>
                </h1>
            </div>
            <div class="flex items-center justify-center">
                <form>
                    <Card class="move-in-right w-full max-w-md md:min-w-xl lg:min-w-2xl shadow-2xl rounded-4xl">
                        <template #content>
                            <div class="flex flex-col mt-4 p-4 md:p-8">
                                <div class="text-center">
                                    <h2 class="text-3xl md:text-5xl font-bold text-blue-primary mb-2">Bienvenido</h2>
                                    <p class="text-gray-600 mb-6 text-2xl lg:text-2xl">
                                        Ingresa tus credenciales para acceder a tu cuenta.
                                    </p>
                                </div>
                                <div class="flex flex-col gap-2">
                                    <label className="font-semibold text-gray-700 text-xl">
                                        Correo electrónico
                                    </label>
                                    <InputText
                                        class="w-full p-3 md:p-4 lg:p-5 text-base md:text-lg lg:text-xl bg-gray-100 rounded-xl"
                                        placeholder="ejemplo@gmail.com" />
                                </div>
                                <div class="flex flex-col gap-2 my-4">
                                    <label className="font-semibold text-gray-700 text-xl">
                                        Contraseña
                                    </label>
                                    <Password
                                    v-model="contrasenia"
                                    placeholder="********"
                                    :toggleMask="true"
                                    :feedback="false"
                                    fluid
                                    :inputClass="[
                                        'w-full md:p-4 lg:p-5 bg-gray-100 rounded-xl text-gray-700',
                                    ]"
                                    :pt="{
                                        maskIcon: { class: 'w-5 h-5 text-gray-500 mr-2' },
                                        unmaskIcon: { class: 'w-5 h-5 text-gray-500 mr-2 ' }
                                    }"
                                    />
                                </div>
                                <div class="flex flex-col gap-2">
                                    <CustomButton
                                        class="w-full mt-6 p-4 text-lg md:text-xl lg:text-2xl bg-blue-primary border-blue-primary hover:bg-blue-primary/90 text-white rounded-xl"
                                        label="Iniciar sesión" />
                                </div>
                            </div>
                        </template>
                    </Card>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import Card from 'primevue/card'
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import CustomButton from '../components/CustomButton.vue';

import { ref } from 'vue';



const contrasenia = ref('');


</script>