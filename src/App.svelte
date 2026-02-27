<script>
  import Header from './lib/components/Header.svelte';
  import Hero from './lib/components/Hero.svelte';
  import WhyBioSlim from './lib/components/WhyBioSlim.svelte';
  import Testimonials from './lib/components/Testimonials.svelte';
  import Cleanse from './lib/components/Cleanse.svelte';
  import Ingredients from './lib/components/Ingredients.svelte';
  import Quality from './lib/components/Quality.svelte';
  import FAQ from './lib/components/FAQ.svelte';
  import Footer from './lib/components/Footer.svelte';
</script>

<div class="min-h-screen bg-gray-100 flex flex-col items-center">
  <Header />
  <main class="flex flex-col items-center gap-20 w-full pb-20">
    <Hero />
    <WhyBioSlim />
    <Testimonials />
    <Cleanse />
    <Ingredients />
    <Quality />
    <FAQ />
  </main>
  <Footer />
</div>
