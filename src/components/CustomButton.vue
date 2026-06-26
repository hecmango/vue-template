<template>
  <Button 
    :class="[
      outlined 
        ? 'border-blue-primary text-blue-primary' 
        : 'bg-blue-primary border-blue-primary'
    ]"
  />
</template>

<script setup lang="ts">
import Button from 'primevue/button';

interface Props {
  outlined?: boolean;
}

withDefaults(defineProps<Props>(), {
  outlined: false
});
</script>