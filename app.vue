<template>
  <div class="main-layout">
    <section class="hero">
      <h1 ref="title" class="title">Kwiaciarnia z Duszą</h1>
      <p>System gotowy. Czekam na Twoje SVG.</p>
      <div class="scroll-indicator">Scrolluj w dół</div>
    </section>

    <section
      class="offer"
      style="background: #1d3b2f; color: white; height: 100vh"
    >
      <h2>Tu będzie skok do króliczej nory...</h2>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { gsap } from 'gsap';

const title = ref(null);

onMounted(() => {
  gsap.from(title.value, {
    opacity: 0,
    scale: 0.8,
    y: 50,
    duration: 1.5,
    ease: 'back.out(1.7)',
  });
});
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&display=swap');
body {
  margin: 0;
  background: #fdfbf7;
  font-family: sans-serif;
}
.hero {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.title {
  font-family: 'Playfair Display', serif;
  font-size: 4rem;
  color: #ff3366;
}
.scroll-indicator {
  margin-top: 50px;
  opacity: 0.5;
  animation: bounce 2s infinite;
}
@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}
</style>
