<script>
  import { animateOnScroll } from '../animate.js';

  const faqs = [
    {
      question: 'What is BioSlim Cleanse and how does it work?',
      answer: 'BioSlim Cleanse is a natural dietary supplement formulated with a proprietary blend of botanicals and fiber to support your digestive system. It works by gently promoting regularity and comfort.',
    },
    {
      question: 'How should I take BioSlim Cleanse?',
      answer: 'Take the recommended dosage as directed on the label, typically with a glass of water. Consistent daily use is recommended for best results.',
    },
    {
      question: 'Are there any side effects?',
      answer: 'BioSlim Cleanse is made with natural ingredients and is generally well-tolerated. As with any supplement, consult your healthcare provider if you have concerns.',
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can modify or cancel your subscription at any time with no hidden fees or commitments.',
    },
  ];

  let openIndex = $state(0);

  function toggle(index) {
    openIndex = openIndex === index ? -1 : index;
  }
</script>

<section class="w-full flex justify-center">
  <div use:animateOnScroll={{ y: 40 }} class="w-full max-w-[1040px] bg-white shadow-xl rounded-2xl p-10 flex gap-10 border border-gray-100">
    <div class="flex flex-col gap-5 max-w-[360px]">
      <div class="flex items-center gap-2 bg-gray-100 rounded-lg px-3.5 py-2 w-fit">
        <span class="text-sm text-gray-700 font-medium">FAQ</span>
      </div>
      <div class="flex flex-col gap-3">
        <h2 class="font-serif text-4xl leading-10 text-gray-900">Your Questions, Answered</h2>
        <hr class="border-gray-200" />
        <p class="text-base text-gray-500 leading-relaxed">A blend of dietary fiber from Oat Bran and Pumpkin Seed with soothing botanicals like Licorice Root and Fennel Seed to support digestive regularity and comfort.</p>
      </div>
    </div>

    <div class="flex-1 flex flex-col gap-3">
      {#each faqs as faq, i}
        <div class="rounded-xl overflow-hidden transition-all duration-300 {openIndex === i ? 'bg-gray-100 shadow-sm' : 'bg-gray-50 hover:bg-gray-100/70'}">
          <button class="w-full flex items-center justify-between p-5 cursor-pointer text-left group" onclick={() => toggle(i)}>
            <span class="text-lg text-gray-700 transition-colors duration-300 group-hover:text-gray-900 pr-4">{faq.question}</span>
            <div class="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 {openIndex === i ? 'bg-green-600 rotate-90' : 'bg-gray-200 group-hover:bg-gray-300'}">
              <svg class="w-4 h-4 transition-colors duration-300 {openIndex === i ? 'text-white' : 'text-gray-600'}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
          {#if openIndex === i}
            <div class="px-5 pb-5">
              <hr class="border-gray-300/50 mb-3" />
              <p class="text-base text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</section>
