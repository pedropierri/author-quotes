const quote =  document.querySelector('#quote-text')
const authorName = document.querySelector('#author-name')
const authorPhoto = document.querySelector('#author-photo')
const newQuoteBtn = document.querySelector('#new-quote-btn')
const quoteArray = [
    {
        name: 'George Bernard Shaw',
        bio: 'An Irish playwright and a co-founder of the London School of Economics.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/2/27/George_Bernard_Shaw_1925.jpg',
        quote: 'Progress is impossible without change, and those who cannot change their minds cannot change anything.'
    },
    {
        name: 'Albert Einstein',
        bio: 'A theoretical physicist who developed the theory of relativity.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Albert_Einstein_Head.jpg',
        quote: 'Imagination is more important than knowledge.'
    },
    {
        name: 'Steve Jobs',
        bio: 'An American business magnate and co-founder of Apple Inc.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Steve_Jobs_at_WWDC_2010_crop.jpg',
        quote: 'The only way to do great work is to love what you do.'
    },
    {
        name: 'Maya Angelou',
        bio: 'An American memoirist, poet, and civil rights activist.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/Maya_Angelou_in_1993.jpg',
        quote: 'Nothing will work unless you do.'
    },
    {
        name: 'Nelson Mandela',
        bio: 'A South African anti-apartheid revolutionary and political leader.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Nelson_Mandela_1994.jpg',
        quote: 'It always seems impossible until it\'s done.'
    },
    {
        name: 'Eleanor Roosevelt',
        bio: 'An American political figure, diplomat, and activist.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Eleanor_Roosevelt_1933.jpg',
        quote: 'The future belongs to those who believe in the beauty of their dreams.'
    },
    {
        name: 'Mahatma Gandhi',
        bio: 'An Indian lawyer, anti-colonial nationalist, and political ethicist.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Gandhi_in_1931.jpg',
        quote: 'The best way to find yourself is to lose yourself in the service of others.'
    },
    {
        name: 'Winston Churchill',
        bio: 'A British statesman and Prime Minister of the United Kingdom.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Winston_Churchill_1943.jpg',
        quote: 'Success is not final, failure is not fatal: it is the courage to continue that counts.'
    },
    {
        name: 'Oscar Wilde',
        bio: 'An Irish poet and playwright.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Oscar_Wilde_circa_1880.jpg',
        quote: 'Be yourself; everyone else is already taken.'
    },
    {
        name: 'Marie Curie',
        bio: 'A Polish and naturalized-French physicist and chemist.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Marie_Curie_c._1920.jpg',
        quote: 'Nothing in life is to be feared, it is only to be understood.'
    },
    {
        name: 'Leonardo da Vinci',
        bio: 'An Italian polymath of the High Renaissance.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Leonardo_da_Vinci_1516_self-portrait.jpg',
        quote: 'Simplicity is the ultimate sophistication.'
    },
    {
        name: 'Stephen King',
        bio: 'An American author of horror, supernatural fiction, and fantasy.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Stephen_King_2011_Shankbone.JPG',
        quote: 'If you don\'t have time to read, you don\'t have the time or the tools to write.'
    },
    {
        name: 'Mark Twain',
        bio: 'An American writer, humorist, entrepreneur, and publisher.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Mark_Twain_in_1907.jpg',
        quote: 'The secret of getting ahead is getting started.'
    },
    {
        name: 'Theodore Roosevelt',
        bio: 'An American politician, statesman, and writer who served as the 26th president of the United States.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Theodore_Roosevelt_1904.jpg',
        quote: 'Believe you can and you\'re halfway there.'
    },
    {
        name: 'Confucius',
        bio: 'A Chinese philosopher of the Spring and Autumn period.',
        photo: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Confucius_by_Wu_Daozi.jpg',
        quote: 'Our greatest glory is not in never falling, but in rising every time we fall.'
    }
];

newQuoteBtn.addEventListener('click', renderNewQuote)

function renderNewQuote() {

}