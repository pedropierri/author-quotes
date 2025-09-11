const quote =  document.querySelector('#quote-text')
const authorName = document.querySelector('#author-name')
const authorPhoto = document.querySelector('#author-photo')
const authorBio = document.querySelector('#author-bio')
const newQuoteBtn = document.querySelector('#new-quote-btn')
const quoteArray = [
    {
        name: 'George Bernard Shaw',
        bio: 'An Irish playwright and a co-founder of the London School of Economics.',
        photo: '../assets/images/authors/george-bernard.jpg',
        quote: 'Progress is impossible without change, and those who cannot change their minds cannot change anything.'
    },
    {
        name: 'Albert Einstein',
        bio: 'A theoretical physicist who developed the theory of relativity.',
        photo: '../assets/images/authors/albert-einstein.jpg',
        quote: 'Imagination is more important than knowledge.'
    },
    {
        name: 'Steve Jobs',
        bio: 'An American business magnate and co-founder of Apple Inc.',
        photo: '../assets/images/authors/steve-jobs.jpg',
        quote: 'The only way to do great work is to love what you do.'
    },
    {
        name: 'Maya Angelou',
        bio: 'An American memoirist, poet, and civil rights activist.',
        photo: '../assets/images/authors/maya-angelou.jpg',
        quote: 'Nothing will work unless you do.'
    },
    {
        name: 'Nelson Mandela',
        bio: 'A South African anti-apartheid revolutionary and political leader.',
        photo: '../assets/images/authors/nelson-mandela.jpg',
        quote: 'It always seems impossible until it\'s done.'
    },
    {
        name: 'Eleanor Roosevelt',
        bio: 'An American political figure, diplomat, and activist.',
        photo: '../assets/images/authors/eleanor-roosevelt.jpg',
        quote: 'The future belongs to those who believe in the beauty of their dreams.'
    },
    {
        name: 'Mahatma Gandhi',
        bio: 'An Indian lawyer, anti-colonial nationalist, and political ethicist.',
        photo: '../assets/images/authors/mahatma-gandhi.jpg',
        quote: 'The best way to find yourself is to lose yourself in the service of others.'
    },
    {
        name: 'Winston Churchill',
        bio: 'A British statesman and Prime Minister of the United Kingdom.',
        photo: '../assets/images/authors/winston-churchill.jpg',
        quote: 'Success is not final, failure is not fatal: it is the courage to continue that counts.'
    },
    {
        name: 'Oscar Wilde',
        bio: 'An Irish poet and playwright.',
        photo: '../assets/images/authors/oscar-wilde.jpg',
        quote: 'Be yourself; everyone else is already taken.'
    },
    {
        name: 'Marie Curie',
        bio: 'A Polish and naturalized-French physicist and chemist.',
        photo: '../assets/images/authors/marie-curie.jpg',
        quote: 'Nothing in life is to be feared, it is only to be understood.'
    },
    {
        name: 'Leonardo da Vinci',
        bio: 'An Italian polymath of the High Renaissance.',
        photo: '../assets/images/authors/leonardo-da-vinci.jpg',
        quote: 'Simplicity is the ultimate sophistication.'
    },
    {
        name: 'Stephen King',
        bio: 'An American author of horror, supernatural fiction, and fantasy.',
        photo: '../assets/images/authors/stephen-king.jpg',
        quote: 'If you don\'t have time to read, you don\'t have the time or the tools to write.'
    },
    {
        name: 'Mark Twain',
        bio: 'An American writer, humorist, entrepreneur, and publisher.',
        photo: '../assets/images/authors/mark-twain.jpg',
        quote: 'The secret of getting ahead is getting started.'
    },
    {
        name: 'Theodore Roosevelt',
        bio: 'An American politician, statesman, and writer who served as the 26th president of the United States.',
        photo: '../assets/images/authors/theodore-roosevelt.jpg',
        quote: 'Believe you can and you\'re halfway there.'
    },
    {
        name: 'Confucius',
        bio: 'A Chinese philosopher of the Spring and Autumn period.',
        photo: '../assets/images/authors/confucius.jpg',
        quote: 'Our greatest glory is not in never falling, but in rising every time we fall.'
    }
];

newQuoteBtn.addEventListener('click', renderNewQuote)

function renderNewQuote() {
    const randomIndex = Math.floor(Math.random() * quoteArray.length)
    quote.textContent = `"${quoteArray[randomIndex].quote}"`
    authorName.textContent = quoteArray[randomIndex].name   
    authorPhoto.src = quoteArray[randomIndex].photo
    authorBio.textContent = quoteArray[randomIndex].bio 
}