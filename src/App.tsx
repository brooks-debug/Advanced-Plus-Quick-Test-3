import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Advanced Plus';
const TEST_UNIT = '3';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. It’s a controversial topic, and there has been _______ of debate about it.'], options: ['much', 'a great deal', 'many'], correct: 1, explanation: '"A great deal" is used with uncountable nouns like "debate" to mean a large amount. "Much" is rarely used in affirmative statements, and "many" is for countable nouns.' },
        { id: 'g2', text: ['2. What I ________ to say was that I was sorry.'], options: ['really meant', 'really mean', 'did really mean'], correct: 0, explanation: 'The past tense "meant" is required to match the past tense context of the sentence ("was that I was sorry").' },
        { id: 'g3', text: ['3. If you want the job, a driving license is ________ necessity.'], options: ['–', 'a', 'the'], correct: 1, explanation: '"Necessity" can be used as a countable noun meaning "an indispensable thing," so it takes the indefinite article "a".' },
        { id: 'g4', text: ['4. _______ that it had the whole audience in stitches!'], options: ['So hilarious the film was', 'Hilarious so the film was', 'So hilarious was the film that'], correct: 2, explanation: 'When a sentence starts with "So + adjective" for emphasis, it triggers subject-verb inversion ("was the film").' },
        { id: 'g5', text: ['5. A Who’s Dan talking to?', 'B Oh, ________ guy he met at the golf club.'], options: ['any', 'some', 'every'], correct: 1, explanation: '"Some" can be used with singular countable nouns to refer to an unknown or unspecified person or thing (meaning "a certain guy").' },
        { id: 'g6', text: ['6. There should be a sieve in ________ cupboard over there. Can you have a look?'], options: ['–', 'the', 'a'], correct: 1, explanation: '"The" is used because the speaker is referring to a specific, identifiable cupboard ("over there").' },
        { id: 'g7', text: ['7. Under no circumstances ________ the house.'], options: ['should you leave', 'you are leaving', 'you should leave'], correct: 0, explanation: 'Negative adverbial phrases at the beginning of a sentence ("Under no circumstances") require subject-auxiliary inversion ("should you leave").' },
        { id: 'g8', text: ['8. If you’re here for ________ two days, I recommend you visit the National Gallery.'], options: ['more', 'some', 'another'], correct: 2, explanation: '"Another" can be used before plural nouns when they are preceded by a number, meaning "an additional two days".' },
        { id: 'g9', text: ['9. In the spooky cottage in the woods, ________ an ancient old man.'], options: ['did', 'lived', 'was living'], correct: 1, explanation: 'When a sentence begins with a prepositional phrase of place for literary effect, the main verb can come before the subject ("lived an ancient old man").' },
        { id: 'g10', text: ['10. When did humans first manage to make________ fire?'], options: ['a', 'the', '–'], correct: 2, explanation: '"Fire" is an uncountable noun here referring to the substance or phenomenon in general, so it takes no article.' },
        { id: 'g11', text: ['11. ________ has the business managed to make a profit.'], options: ['Only in the last few years', 'In only the last few years', 'Only in the few last years'], correct: 0, explanation: 'Phrases starting with "Only" placed at the beginning of a sentence for emphasis trigger subject-verb inversion ("has the business managed").' },
        { id: 'g12', text: ['12. That restaurant does a great buffet ________ Saturday.'], options: ['some', 'every other', 'may more'], correct: 1, explanation: '"Every other Saturday" is a standard phrase meaning occurring on alternate Saturdays.' },
        { id: 'g13', text: ['13. _______ was a bit of peace and quiet!'], options: ['All what I wanted', 'What all I wanted', 'All I wanted'], correct: 2, explanation: '"All I wanted" functions as a pseudo-cleft subject meaning "The only thing I wanted". We do not use "what" after "all" in this structure.' },
        { id: 'g14', text: ['14. I’m not impressed with this hotel – there ________ hairdryer in my room!'], options: ['’s no', 'isn’t', '’s not any'], correct: 0, explanation: '"There\'s no" + noun is a strong, emphatic way to state the absence of something. "Isn\'t a" would be grammatically correct, but "isn\'t" alone lacks the article.' },
        { id: 'g15', text: ['15. ________ on the balcony, was his beloved Juliet!'], options: ['Having waited', 'Waiting', 'To wait'], correct: 1, explanation: 'A present participle ("Waiting") can begin a participial phrase to describe the state or ongoing action of the subject ("Juliet").' },
        { id: 'g16', text: ['16. I thought you said Elliott was ________ lawyer.'], options: ['the', '–', 'a'], correct: 2, explanation: 'Professions require the indefinite article "a" or "an" when referring to what someone does for a living.' },
        { id: 'g17', text: ['17. _______ go out with Craig – we simply have nothing in common!'], options: ['Never again will I', 'I will never again', 'Never again I will'], correct: 0, explanation: 'Starting a sentence with the negative adverbial "Never again" requires subject-auxiliary inversion ("will I").' },
        { id: 'g18', text: ['18. A Why was his job application rejected?', 'B Because he had been ________ political activist in his youth.'], options: ['the', '–', 'a'], correct: 2, explanation: 'The indefinite article "a" is required when classifying someone or stating their role/profession.' },
        { id: 'g19', text: ['19. ________ made the discovery which led to the breakthrough.'], options: ['Carolina it was who', 'It was Carolina who', 'Who was it Carolina'], correct: 1, explanation: 'This is a cleft sentence ("It was [Focus] who/that [Clause]") used to emphasize that Carolina, and nobody else, made the discovery.' },
        { id: 'g20', text: ['20. ________ the mystery bunch of flowers was a card with a heart on it.'], options: ['Attaching', 'Having attached to', 'Attached to'], correct: 2, explanation: 'The past participle phrase "Attached to" is used here in front position for descriptive emphasis, with the verb coming before the subject ("was a card").' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) A, B, or C to complete the sentences.\nb Tick (✓) the word, A, B, or C to complete the idioms.',
      questions: [
        { id: 'v1', text: ['1. The police can’t charge the suspect until they have ________ all of the evidence.'], options: ['concluded', 'revealed', 'examined'], correct: 2, explanation: 'To "examine" evidence means to look at it closely and carefully to discover facts. "Conclude" and "reveal" do not collocate with evidence in this manner.' },
        { id: 'v2', text: ['2. The results will be published once all the data has been thoroughly ________ by our team of experts.'], options: ['analysed', 'proven', 'extracted'], correct: 0, explanation: '"Analysed" is the standard verb for thoroughly processing and interpreting scientific or statistical data.' },
        { id: 'v3', text: ['3. Many of Shakespeare’s plays had a political ________.'], options: ['gimmick', 'agenda', 'criteria'], correct: 1, explanation: 'A "political agenda" refers to the underlying political intentions or motives within a piece of work.' },
        { id: 'v4', text: ['4. Scientists are concerned about the recent ________ in insect species.'], options: ['advance', 'decline', 'record'], correct: 1, explanation: 'A "decline" signifies a decrease or drop in numbers, which is a common concern regarding species populations.' },
        { id: 'v5', text: ['5. How would you ________ these factors in terms of significance?'], options: ['claim', 'show', 'rank'], correct: 2, explanation: 'To "rank" means to place things in a hierarchical order based on a specific criterion, such as significance.' },
        { id: 'v6', text: ['6. I just can’t _____ any truth in those claims circulating in the media at the moment.'], options: ['take forth', 'perceive', 'realize'], correct: 1, explanation: 'To "perceive truth" means to become aware of or to see the validity in something. "Take forth" is not a standard phrase.' },
        { id: 'v7', text: ['7. In terms of well-being, we advise people of all ages to ________ their mental health.'], options: ['record', 'prioritize', 'extract'], correct: 1, explanation: 'To "prioritize" mental health means to treat it as the most important thing to focus on and take care of.' },
        { id: 'v8', text: ['8. You need to study the graph in order to ________ the key information.'], options: ['extract', 'contract', 'address'], correct: 0, explanation: 'To "extract information" means to draw out or identify specific, useful data from a larger source like a graph.' },
        { id: 'v9', text: ['9. The exercise programme for over 70s has _____ some positive results.'], options: ['revealed', 'prioritized', 'increased'], correct: 0, explanation: 'A programme or study "reveals" (brings to light) results. "Increased results" would sound awkward here without specifying what is increasing.' },
        { id: 'v10', text: ['10. Othello is known as one of Shakespeare’s greatest _____.'], options: ['roles', 'tragedies', 'records'], correct: 1, explanation: 'Othello is a play, specifically belonging to the genre of "tragedies" written by Shakespeare.' },
        { id: 'v11', text: ['11. Researchers are working hard to ________ the progress of their research in order to find a faster solution to the problem.'], options: ['prioritize', 'rank', 'accelerate'], correct: 2, explanation: 'To "accelerate" progress means to speed it up, which aligns with the goal of finding a "faster" solution.' },
        { id: 'v12', text: ['12. So, given all the evidence, what would you _____?'], options: ['prove', 'conclude', 'state'], correct: 1, explanation: '"Conclude" means to arrive at a judgment or opinion by reasoning based on the provided evidence.' },
        { id: 'v13', text: ['13. TV dance shows have led to a ________ in the number of people taking up ballroom and Latin dancing.'], options: ['record', 'peak', 'rise'], correct: 2, explanation: 'A "rise" indicates an increase in numbers. While "peak" could be possible, "rise" is the more standard collocation with "led to a... in the number of".' },
        { id: 'v14', text: ['14. The schoolboys were unable to suppress their _____ at their friend’s joke.'], options: ['mirth', 'pun', 'knack'], correct: 0, explanation: '"Mirth" means amusement, especially as expressed in laughter. You suppress mirth at a joke.' },
        { id: 'v15', text: ['15. Unfortunately, some results had to be ________ due to errors made in one of the trials.'], options: ['discounted', 'revealed', 'addressed'], correct: 0, explanation: 'To "discount" results means to ignore or discard them because they are considered inaccurate or unreliable.' },
        { id: 'v16', text: ['16. Amelia doesn’t know about the surprise party so _____.'], options: ['wear your heart on your sleeve', 'mum’s the word', 'don’t break the ice'], correct: 1, explanation: '"Mum\'s the word" is an idiom meaning to keep quiet or keep a secret.' },
        { id: 'v17', text: ['17. There are so many opportunities out there for you – the world’s _____!'], options: ['neither here nor there', 'too much of a good thing', 'your oyster'], correct: 2, explanation: '"The world is your oyster" is an idiom meaning you are in a position to take the opportunities that life has to offer.' },
        { id: 'v18', text: ['18. We aren’t getting very far with this discussion. In fact, I think we’ve come _____!'], options: ['into thin air', 'what may', 'full circle'], correct: 2, explanation: 'To come "full circle" means to return to the original position or starting point without having made any real progress.' },
        { id: 'v19', text: ['19. Don’t worry. Passing your exams isn’t _____!'], options: ['come what may', 'the be-all and end-all', 'neither here nor there'], correct: 1, explanation: '"The be-all and end-all" means the most important or defining element. Missing it isn\'t the end of the world.' },
        { id: 'v20', text: ['20. I know it seems unfair not to let you go out until you’ve finished your assignment, but sometimes you have to _____.'], options: ['be cruel to be kind', 'lie low', 'send someone packing'], correct: 0, explanation: '"Be cruel to be kind" means to do something that seems harsh but is ultimately for the person\'s own good.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the correctly stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['cr<b>u</b>el', 'infl<b>u</b>ential', 'tr<b>u</b>th'], correct: 1, explanation: 'The "u" in "influential" typically makes a short /ʊ/ or schwa /ə/ sound. The "u" in "cruel" and "truth" both share the long /uː/ sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['anal<b>y</b>se', 'priorit<b>i</b>ze', 'confl<b>i</b>ct'], correct: 2, explanation: '"Conflict" uses the short /ɪ/ vowel sound. "Analyse" and "prioritize" both share the /aɪ/ (eye) diphthong.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['l<b>o</b>w', 'contr<b>o</b>l', 'pr<b>o</b>ve'], correct: 2, explanation: '"Prove" has the long /uː/ vowel sound. "Low" and "control" both share the /əʊ/ (oh) diphthong.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['perc<b>ei</b>ve', 'j<b>ea</b>lousy', 't<b>ee</b>n'], correct: 1, explanation: '"Jealousy" uses the short /e/ vowel sound. "Perceive" and "teen" both share the long /iː/ vowel sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['aff<b>ai</b>r', 'portr<b>ai</b>t', 'ch<b>a</b>se'], correct: 0, explanation: '"Affair" has the /eə/ (air) diphthong. "Portrait" and "chase" share the /eɪ/ (ay) diphthong.' },
        { id: 'p6', text: ['6. Which is the correctly stressed syllable?'], options: ['<b>PAS</b>|sion|ate', 'pas|<b>SION</b>|ate', 'pas|sion|<b>ATE</b>'], correct: 0, explanation: 'The word "passionate" is stressed on the first syllable (PAS-sion-ate).' },
        { id: 'p7', text: ['7. Which is the correctly stressed syllable?'], options: ['<b>AP</b>|prox|i|mate|ly', 'ap|<b>PROX</b>|i|mate|ly', 'ap|prox|i|<b>MATE</b>|ly'], correct: 1, explanation: 'The word "approximately" is stressed on the second syllable (ap-PROX-i-mate-ly).' },
        { id: 'p8', text: ['8. Which is the correctly stressed syllable?'], options: ['<b>IR</b>|rel|e|vant', 'ir|<b>REL</b>|e|vant', 'ir|rel|<b>E</b>|vant'], correct: 1, explanation: 'The word "irrelevant" is stressed on the second syllable (ir-REL-e-vant).' },
        { id: 'p9', text: ['9. Which is the correctly stressed syllable?'], options: ['<b>CRI</b>|te|ri|a', 'cri|<b>TE</b>|ri|a', 'cri|te|<b>RI</b>|a'], correct: 1, explanation: 'The word "criteria" is stressed on the second syllable (cri-TE-ri-a).' },
        { id: 'p10', text: ['10. Which is the correctly stressed syllable?'], options: ['<b>STEA</b>|di|ly', 'stea|<b>DI</b>|ly', 'stea|di|<b>LY</b>'], correct: 0, explanation: 'The word "steadily" is stressed on the first syllable (STEAD-i-ly).' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}