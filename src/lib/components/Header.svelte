<script>
  import { onMount } from 'svelte';
  import logo from '../../assets/images/logo.svg';
  import headerIcons from '../../assets/images/header-icons.svg';

  let scrolled = $state(false);

  onMount(() => {
    const onScroll = () => { scrolled = window.scrollY > 80; };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<style>
  .header-enter {
    animation: headerSlide 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
  }
  @keyframes headerSlide {
    from { opacity: 0; transform: translate(-50%, -60px); }
    to { opacity: 1; transform: translate(-50%, 0); }
  }
</style>

<header
  class="header-enter fixed top-4 left-1/2 z-50 transition-all duration-500 ease-out
    {scrolled
      ? 'bg-white/90 shadow-lg backdrop-blur-xl rounded-2xl px-6 py-3 max-w-[800px] w-[90%]'
      : 'bg-white/10 backdrop-blur-md rounded-3xl px-8 py-4 max-w-[1000px] w-[90%] border border-white/20'}"
>
  <nav class="flex items-center justify-between">
    <a href="/" class="transition-transform duration-300 hover:scale-105">
      <img src={logo} alt="BioSlim" class="h-[18px] transition-all duration-500 {scrolled ? 'invert' : ''}" />
    </a>
    <div class="flex items-center gap-6">
      <a href="#product" class="text-sm transition-all duration-300 hover:text-green-500 {scrolled ? 'text-gray-900' : 'text-white/90'}">Product</a>
      <span class="w-px h-3 {scrolled ? 'bg-gray-300' : 'bg-white/30'}"></span>
      <a href="#about" class="text-sm transition-all duration-300 hover:text-green-500 {scrolled ? 'text-gray-900' : 'text-white/90'}">About</a>
      <span class="w-px h-3 {scrolled ? 'bg-gray-300' : 'bg-white/30'}"></span>
      <a href="#why" class="text-sm transition-all duration-300 hover:text-green-500 {scrolled ? 'text-gray-900' : 'text-white/90'}">Why it Works?</a>
    </div>
    <div class="flex items-center gap-4">
      <img src={headerIcons} alt="" class="h-6 transition-all duration-500 {scrolled ? 'invert' : ''}" />
    </div>
  </nav>
</header>
