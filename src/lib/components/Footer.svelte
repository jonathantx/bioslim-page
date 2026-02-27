<script>
  import { animateOnScroll } from '../animate.js';
  import footerLogo from '../../assets/images/footer-logo.svg';
</script>

<footer class="w-full flex flex-col items-center">
  <div use:animateOnScroll={{ y: 30 }}
       class="w-full max-w-[1040px] relative overflow-hidden rounded-t-2xl"
       style="background: linear-gradient(135deg, #166534 0%, #15803d 60%, #14532d 100%);">

    <span class="absolute inset-0 flex items-center justify-center text-white/[0.03] text-[220px] font-serif select-none pointer-events-none tracking-[0.15em] whitespace-nowrap overflow-hidden">
      BioSlim
    </span>

    <div class="relative z-10 flex gap-10 px-14 py-16">
      <div class="flex-shrink-0">
        <img src={footerLogo} alt="BioSlim" class="w-[220px] opacity-90" />
      </div>
      <div class="flex gap-16 flex-1 pt-2">
        <div class="flex flex-col gap-3">
          <h4 class="text-sm font-semibold text-white tracking-wider uppercase">About Us</h4>
          <p class="text-sm text-white/50 leading-relaxed">Company info placeholder</p>
        </div>
        <div class="flex flex-col gap-3">
          <h4 class="text-sm font-semibold text-white tracking-wider uppercase">Contact</h4>
          <p class="text-sm text-white/50 leading-relaxed">Contact info placeholder</p>
        </div>
        <div class="flex flex-col gap-3">
          <h4 class="text-sm font-semibold text-white tracking-wider uppercase">Information</h4>
          <p class="text-sm text-white/50 leading-relaxed">Legal info placeholder</p>
        </div>
      </div>
    </div>

    <div class="relative z-10 border-t border-white/10 px-14 py-4">
      <span class="text-xs text-white/30">&copy; 2026 BioSlim. All rights reserved.</span>
    </div>
  </div>
</footer>
