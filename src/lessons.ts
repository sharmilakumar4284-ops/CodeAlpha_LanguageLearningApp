export type Category = 'Vocabulary' | 'Phrases' | 'Grammar';
export type Language = 'Spanish' | 'French';
/** say: pronunciation written for English speakers. Capitals mark stress in Spanish. */
export type Item = { term: string; meaning: string; say: string };

export const CATEGORIES: Category[] = ['Vocabulary', 'Phrases', 'Grammar'];
export const SPEECH_CODE: Record<Language, string> = { Spanish: 'es-ES', French: 'fr-FR' };

const item = (term: string, meaning: string, say: string): Item => ({ term, meaning, say });

export const LESSONS: Record<Language, Record<Category, Item[]>> = {
  Spanish: {
    Vocabulary: [
      item('agua', 'water', 'AH-gwah'),
      item('casa', 'house', 'KAH-sah'),
      item('libro', 'book', 'LEE-broh'),
      item('perro', 'dog', 'PEH-rroh'),
      item('gato', 'cat', 'GAH-toh'),
      item('comida', 'food', 'koh-MEE-dah'),
      item('amigo', 'friend', 'ah-MEE-goh'),
      item('escuela', 'school', 'ehs-KWEH-lah'),
    ],
    Phrases: [
      item('Hola', 'Hello', 'OH-lah'),
      item('Buenos días', 'Good morning', 'BWEH-nohs DEE-ahs'),
      item('Gracias', 'Thank you', 'GRAH-syahs'),
      item('Por favor', 'Please', 'pohr fah-BOHR'),
      item('¿Cómo estás?', 'How are you?', 'KOH-moh ehs-TAHS'),
      item('Me llamo…', 'My name is…', 'meh YAH-moh'),
      item('Lo siento', 'I am sorry', 'loh SYEHN-toh'),
      item('Adiós', 'Goodbye', 'ah-DYOHS'),
    ],
    Grammar: [
      item('yo soy', 'I am (identity)', 'yoh soy'),
      item('tú eres', 'you are (informal)', 'too EH-rehs'),
      item('él es', 'he is', 'ehl ehs'),
      item('yo tengo', 'I have', 'yoh TEHN-goh'),
      item('nosotros somos', 'we are', 'noh-SOH-trohs SOH-mohs'),
      item('el niño', 'the boy (masculine)', 'ehl NEE-nyoh'),
      item('la niña', 'the girl (feminine)', 'lah NEE-nyah'),
    ],
  },
  French: {
    Vocabulary: [
      item('eau', 'water', 'oh'),
      item('maison', 'house', 'meh-ZOHN'),
      item('livre', 'book', 'LEEV-ruh'),
      item('chien', 'dog', 'shyan'),
      item('chat', 'cat', 'shah'),
      item('nourriture', 'food', 'noo-ree-TOOR'),
      item('ami', 'friend', 'ah-MEE'),
      item('école', 'school', 'ay-KOL'),
    ],
    Phrases: [
      item('Salut', 'Hi', 'sah-LOO'),
      item('Bonjour', 'Good morning', 'bohn-ZHOOR'),
      item('Merci', 'Thank you', 'mehr-SEE'),
      item("S'il vous plaît", 'Please', 'seel voo PLEH'),
      item('Comment ça va ?', 'How are you?', 'koh-mahn sah VAH'),
      item("Je m'appelle…", 'My name is…', 'zhuh mah-PEHL'),
      item('Je suis désolé', 'I am sorry', 'zhuh swee day-zoh-LAY'),
      item('Au revoir', 'Goodbye', 'oh ruh-VWAHR'),
    ],
    Grammar: [
      item('je suis', 'I am', 'zhuh swee'),
      item('tu es', 'you are (informal)', 'too eh'),
      item('il est', 'he is', 'eel eh'),
      item("j'ai", 'I have', 'zhay'),
      item('nous sommes', 'we are', 'noo som'),
      item('le garçon', 'the boy (masculine)', 'luh gar-SOHN'),
      item('la fille', 'the girl (feminine)', 'lah FEE-yuh'),
    ],
  },
};
