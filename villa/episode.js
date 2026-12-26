/* Villa Mon type, épisode 1. Tout le texte est ici.
   Une réplique : [qui, humeur, texte]. qui : A (le flirt), B (les crêpes), E (l'ex), K (Kelly), C (Charline), O (Bob), '' (narration).
   ['lieu', nom] change le décor. ['entre', qui, humeur] fait apparaître quelqu'un sans parler. ['si', p => test, [étapes], [sinon]] dépend des choix passés (p).
   {A} : prénom. [A:il|elle] : accord.
   LE TEST CACHÉ. Chaque réponse pèse sur un ou plusieurs axes, sans que la personne le sache :
   r rassuré (attachement anxieux), d distance (attachement évitant), p parler (voix / silence face au conflit), e écoute (réactivité à l'autre), f franchise (dire / cacher).
   Chaque axe est observé dans au moins cinq situations différentes, et aucune réponse n'est « la bonne ». m : ce qu'on ressort à la fin. h : la situation, pour l'hésitation. */
window.EPISODE={
roles:{A:'ton flirt',B:'ton autre crush',K:'candidate',E:'ton ex',C:'productrice',O:'son mari'},
debut:[
['titre','Villa Mon type','Épisode 1 : ton ex est dans la piscine'],
['lieu','piscine'],
['','','Bienvenue à la villa ! Ça fait trois jours que tu vis ici, avec des célibataires venus trouver l’amour.'],
['entre','A','drague'],
['','','Voici {A}. Entre vous deux, il se passe quelque chose depuis le premier soir.'],
['A','drague','Salut, toi. T’as bien dormi, ou t’as pensé à moi ?'],
['entre','B','gene'],
['','','Et voici {B}, qui cuisine pour tout le monde. Surtout quand le stress monte.'],
['B','gene','J’ai fait des crêpes. Beaucoup trop de crêpes.'],
['','','[B:Lui aussi|Elle aussi] te plaît. Et ce soir, tu devras choisir.']],
choix:[
/* 0. L'invitation : mise en route, poids léger */
{h:'pour choisir entre la terrasse et les crêpes',ctx:'Tu vis dans une villa de télé-réalité. {A} et {B} te plaisent, et ce soir, tu devras choisir.',avant:[['lieu','piscine'],['A','drague','Viens, je nous ai réservé la terrasse. Juste toi et moi.'],['B','gene','Ah. Moi, je t’avais préparé un petit-déjeuner.']],
q:'{A} t’invite sur la terrasse. {B} t’a préparé à manger. Tu fais quoi ?',o:[
 {t:'J’accompagne {A} en terrasse, et je m’excuse auprès de {B}.',f:1,p:1,m:'Entre deux invitations, t’as choisi {A}, et tu l’as dit à {B} en face',s:[['A','sourire','Bonne réponse.'],['B','gene','Pas de souci. Je vais les manger, moi, ces crêpes.'],['K','rire','Deux rendez-vous avant midi ! Moi, c’est Kelly. Je suis là pour l’ambiance.']]},
 {t:'Je reste pour les crêpes, et je le dis à {A}.',f:1,e:1,m:'Entre deux invitations, t’as choisi les crêpes de {B}, et tu l’as dit à {A}',s:[['B','rire','Elle est moche, mais elle est faite avec le cœur !'],['A','blase','Une crêpe. Je viens de perdre contre une crêpe.'],['K','rire','Deux rendez-vous avant midi ! Moi, c’est Kelly. Je suis là pour l’ambiance.']]},
 {t:'Je propose de manger tous les trois.',e:1,f:-1,m:'T’as proposé un petit-déj à trois pour ne vexer personne',s:[['K','rire','Deux rendez-vous avant midi ! Moi, c’est Kelly. Je suis là pour l’ambiance.'],['K','rire','À trois ? J’apporte le café, et les questions gênantes !']]},
 {t:'« À plus tard. » D’abord, un café, sans personne.',d:2,m:'Deux personnes t’invitaient. T’as préféré un café sans personne',s:[['A','blase','On vient vraiment de perdre contre un café ?'],['B','sourire','Au moins, c’est du bon café.'],['K','rire','Deux rendez-vous avant midi ! Moi, c’est Kelly. Je suis là pour l’ambiance.']]}]},
/* 1. La bonne nouvelle : réactivité à la joie de l'autre */
{h:'quand {A} t’a annoncé son contrat à l’étranger',avant:[['lieu','regie'],['C','fier','Moi, c’est Charline, je produis cette émission. Lui, c’est Bob, mon mari.'],['O','content','Bonjour ! Moi, je m’occupe des câbles.'],['C','neutre','La règle est simple. Ce soir, t’as la suite de la villa pour vingt-quatre heures. Tu peux inviter une personne, ou la garder pour toi.'],['O','gene','Et si les deux lui plaisent ?'],['C','fier','C’est pour ça qu’on a une émission, Bob.'],['lieu','midi'],['entre','A','rire'],['','','À midi, {A} te rejoint sur la terrasse, avec un immense sourire.'],['A','rire','Devine qui vient de signer le plus gros contrat de sa vie ! Trois mois à Lisbonne !'],['','','Trois mois. À Lisbonne. Sans toi.']],
q:'{A} t’annonce une super nouvelle : un contrat de trois mois à l’étranger. Ta première réaction ?',o:[
 {t:'« Mais c’est génial ! Raconte-moi tout ! »',e:2,r:-1,m:'Quand {A} t’a annoncé une bonne nouvelle, t’as voulu tous les détails avant de penser à toi',s:[['A','sourire','T’es la première personne qui me demande de raconter. D’habitude, on me demande combien.']]},
 {t:'« Trois mois ? Et nous, dans tout ça ? »',r:2,p:1,f:1,m:'{A} t’annonçait une bonne nouvelle. T’as d’abord pensé à ce qu’elle changeait pour vous deux',s:[['A','gene','Je… je n’avais pas pensé à ça. Enfin si. Un peu.']]},
 {t:'« Bravo, c’est mérité. »',d:1,e:-1,m:'À une énorme bonne nouvelle, t’as répondu « bravo », et c’est tout',s:[['A','sourire','Merci ! Et… c’est tout ?']]},
 {t:'« Attends, t’es [A:sûr|sûre] que c’est sérieux, ce contrat ? »',e:-1,f:1,m:'À une énorme bonne nouvelle, t’as répondu par une inquiétude',s:[['A','blase','Merci. J’avais presque réussi à être de bonne humeur.']]}]},
/* 2. La vidéo : définir la relation, ou garder ses distances */
{h:'quand {A} a voulu publier la vidéo de vous deux',avant:[['A','drague','Allez, une vidéo pour fêter ça. Ne bouge pas.'],['','','{A} filme quelques secondes. Sur l’écran, on dirait un vrai couple.'],['A','rire','Regarde-nous ! Je peux la mettre en story ?']],
q:'Vous vous connaissez depuis trois jours. {A} veut publier une vidéo où vous avez l’air en couple. Tu lui réponds quoi ?',o:[
 {t:'« Vas-y, publie, elle est trop belle ! »',d:-2,r:1,m:'Après trois jours, t’étais d’accord pour que tout le monde vous voie en couple',s:[['A','rire','C’est parti !']]},
 {t:'« Montre-moi d’abord. »',d:1,p:1,m:'Avant la publication de votre vidéo, t’as demandé à la voir',s:[['A','gene','T’as raison. J’ai un double menton, là.']]},
 {t:'« Garde-la pour nous, pour l’instant. »',d:2,f:1,m:'La vidéo où vous aviez l’air en couple, tu l’as gardée loin des autres',s:[['A','sourire','D’accord. Elle reste dans mon téléphone.']]},
 {t:'« Attends… on est quoi, au juste, toi et moi ? »',r:2,p:2,m:'Au bout de trois jours, t’as demandé « on est quoi, au juste ? »',s:[['A','gene','On est… euh… sur une terrasse.']]}]},
/* 3. Le « vu » : l'ambiguïté, déclencheur classique de la peur du rejet */
{h:'devant ton message resté en « vu »',avant:[['son','vibre'],['entre','A','gene'],['','','Son téléphone vibre. {A} lit le message, et son sourire disparaît.'],['A','gene','Il faut que j’y aille. Je reviens dans cinq minutes, promis.'],['lieu','cuisine'],['entre','B','sourire'],['tel','Deux heures plus tard, toujours personne. Et ton message est resté en « vu ».',[['Toi','T’es où ?'],['{A}','Vu à 14 h 02']]],['B','sourire','Tu peux fixer ton écran, {A} ne répondra pas plus vite.']],
q:'{A} devait revenir dans cinq minutes. Ça fait deux heures, et ton message est en « vu ». Tu fais quoi ?',o:[
 {t:'Je renvoie un petit message.',r:2,m:'Après deux heures en « vu », t’as renvoyé un message',s:[['','','« Tout va bien ? » Vu, deux minutes plus tard. Toujours rien.'],['O','triste','Oh non. Pas le deuxième « vu ».']]},
 {t:'J’attends. Il y a sûrement une raison.',r:-2,p:-1,m:'Après deux heures en « vu », t’as pensé qu’il y avait sûrement une raison',s:[['B','sourire','Moi, j’aurais déjà appelé les pompiers.']]},
 {t:'Je pars à sa recherche pour comprendre.',p:2,r:1,m:'Après deux heures en « vu », t’as cherché la réponse sur place',s:[['','','Sa porte est fermée. Derrière, {A} parle au téléphone, tout bas. Personne ne t’ouvre.'],['','','Tu retournes dans la cuisine. {B} t’a gardé une place.']]},
 {t:'Je range mon téléphone. « {B}, tu me montres tes crêpes ? »',d:2,p:-1,m:'Après deux heures en « vu », t’as rangé ton téléphone et t’as fait des crêpes',s:[['B','rire','Première règle : on rate toujours les trois premières !']]}]},
/* 4. La confidence : l'écoute, quand l'autre est fragile */
{h:'quand {B} t’a confié son histoire',avant:[['B','gene','Je peux te dire un truc ? La dernière personne que j’ai aimée a fini par retourner avec son ex.'],['B','triste','Depuis, j’ai peur que ça recommence.'],['','','{B} regarde la caméra, au-dessus du frigo.'],['B','gene','Je ne sais même pas pourquoi je te dis ça ici.']],
q:'{B} te confie une peur, puis hésite à continuer. Tu lui réponds quoi ?',o:[
 {t:'« Tu veux m’en parler ? Je t’écoute. »',e:2,m:'Quand {B} s’est [B:confié|confiée], t’as posé une question au lieu de donner un avis',s:[['B','sourire','Oui. Mais viens, on se met un peu plus loin.']]},
 {t:'« J’ai vécu la même chose. Tu veux que je te raconte ? »',f:2,m:'Quand {B} s’est [B:confié|confiée], t’as raconté ton histoire aussi',s:[['B','sourire','Oui. Ça m’aiderait de savoir comment t’as fait, après.']]},
 {t:'« Ne t’inquiète pas, ça va passer. On finit les crêpes ? »',e:-2,d:1,m:'Quand {B} s’est [B:confié|confiée], t’as répondu « ça va passer »',s:[['B','gene','D’accord. La prochaine, c’est toi qui la retournes.']]},
 {t:'« Pourquoi tu me racontes ça, à moi ? »',r:1,p:1,m:'Quand {B} s’est [B:confié|confiée], t’as voulu savoir pourquoi {B} te racontait ça',s:[['B','gene','Parce que j’aimerais savoir si je peux te faire confiance.']]}]},
/* 5. La rumeur : soupçon, preuve ou indifférence */
{h:'face à la rumeur de Kelly',avant:[['B','gene','Et toi, ton ex… c’est vraiment terminé ?'],['','','Avant que tu répondes, Kelly passe la tête par la porte.'],['K','secret','Ah, vous en êtes déjà là ? Viens, il faut que je te parle.'],['lieu','piscine'],['K','secret','Hier soir, quelqu’un de la villa a écrit à ton ex. Sans te le dire.'],['K','drague','Je ne te dirai pas qui. Je ne balance pas. Enfin… pas gratuitement.']],
q:'Kelly jure que quelqu’un de la villa a écrit à ton ex en cachette. Elle refuse de dire qui. Tu fais quoi ?',o:[
 {t:'« T’as vu quoi, exactement ? »',e:1,p:1,m:'Face à une rumeur, t’as demandé des faits',s:[['K','secret','Un téléphone, dans le couloir. Et des mains qui tremblaient.']]},
 {t:'Je pense à {A}. Je vais lui demander en face.',p:2,r:2,m:'Face à une rumeur, t’as tout de suite soupçonné {A}',s:[['K','rire','En face ? Oh, j’adore cette émission.'],['','','Tu fais deux pas vers {A}. Un bruit te coupe dans ton élan.']]},
 {t:'« Sans preuve, je ne crois personne. »',r:-2,m:'Face à une rumeur, t’as attendu des preuves',s:[['K','vexe','C’est une réaction très mature. Je suis extrêmement déçue.']]},
 {t:'« Si ça me concerne, on viendra me le dire. »',d:2,p:-2,m:'Face à une rumeur sur toi, t’as attendu qu’on vienne te parler',s:[['K','drague','Tu veux parier ?']]}]},
/* 6. L'ex arrive : transparence envers les autres */
{h:'quand ton ex est [E:sorti|sortie] de la piscine',avant:[['son','plouf'],['','','Un énorme plouf ! Tout le monde se retourne.'],['E','sourire','J’avais prévu une arrivée beaucoup plus classe.'],['','','{E}. Ton ex. Dans la piscine de la villa, avec une rose à la main.'],['O','choc','La rose a survécu ?'],['C','fier','La rose, oui. Pour le reste, on va voir.'],['lieu','piscine'],['E','drague','C’est l’émission qui m’a fait venir. Mais hier soir, quelqu’un d’ici m’a aussi envoyé un message. Sur nous deux.'],['E','gene','On peut se parler ? Sans les autres.']],
ctx:'Plouf ! Ton ex vient de débarquer dans la villa.',q:'Ton ex veut te parler en privé. {A} et {B} vous regardent. Tu fais quoi ?',o:[
 {t:'« D’accord, on va au calme. »',e:1,f:-1,m:'Ton ex voulait te parler en privé. T’as dit oui, sans prévenir personne',s:[['A','blase','Au calme. D’accord. Super.']]},
 {t:'« D’accord. Mais j’explique d’abord aux autres. »',f:2,p:1,m:'Avant de parler à ton ex, t’as prévenu les autres',s:[['B','sourire','Merci de nous le dire. Vraiment.']]},
 {t:'« Ce que t’as à me dire, dis-le ici. »',p:1,r:1,e:-1,m:'À ton ex qui voulait te parler en privé, t’as répondu « dis-le ici »',s:[['E','gene','Devant dix caméras ? Non. C’est à toi que je veux le dire.'],['E','gene','Je peux au moins te montrer le message ?'],['','','Tu fais signe à {E} de te suivre dans le couloir.']]},
 {t:'« Pas maintenant. J’ai besoin de respirer. »',d:2,f:1,m:'Quand ton ex a débarqué, t’as demandé de l’air avant de parler',s:[['','','Tu tiens dix minutes. Puis tu retrouves {E} dans le couloir. Ce message, tu veux le voir.']]}]},
/* 7. La deuxième chance : dire un sentiment confus */
{h:'quand ton ex t’a proposé une deuxième chance',avant:[['lieu','couloir'],['E','gene','Tiens, regarde. C’est le message que j’ai reçu hier.'],['tel','Le nom est caché. Mais le message, lui, est très clair.',[['Quelqu’un de la villa','Entre vous, c’est vraiment fini ? Je commence à m’attacher, et j’ai peur d’être un pansement.']]],['E','sourire','Je ne te dirai pas qui c’est. Cette personne te le dira.'],['E','triste','Moi, je suis là pour autre chose. Tu me manques.']],
q:'Ton ex veut une deuxième chance avec toi. Toi, tu ressens encore quelque chose, sans savoir quoi. Tu lui réponds quoi ?',o:[
 {t:'« J’y pense aussi. Je ne vais pas te mentir. »',f:2,r:1,m:'À ton ex, t’as avoué que tu y pensais encore',s:[['E','sourire','Alors j’ai bien fait de venir.']]},
 {t:'« Qu’est-ce qui serait différent, cette fois ? »',e:1,p:2,m:'À ton ex, t’as demandé ce qui serait différent cette fois',s:[['E','triste','Cette fois, j’écouterais. Avant, j’attendais juste mon tour de parler.']]},
 {t:'« Tu comptes pour moi, mais c’est fini. »',f:2,d:1,r:-1,m:'À ton ex, t’as dit « tu comptes pour moi, mais c’est fini »',s:[['E','triste','D’accord. Au moins, c’est clair.']]},
 {t:'« Je ne peux pas te répondre maintenant. »',d:1,p:-2,m:'La proposition de ton ex, tu l’as laissée sans réponse',s:[['E','sourire','Ce n’est pas un non.']]}]},
/* 8. Le confessionnal : ce qu'on dit quand on croit que personne ne juge */
{h:'au confessionnal, pour dire avec qui tu voulais être',avant:[['lieu','confess'],['','','La production t’appelle au confessionnal. Un fauteuil, un micro, et personne pour te couper.'],['C','neutre','Ce matin, deux personnes te plaisaient. Maintenant, ton ex est dans le couloir.']],
q:'Si on coupait toutes les caméras, là, maintenant, tu voudrais passer la soirée avec qui ?',o:[
 {t:'« {A}. Avec [A:lui|elle], je ne sais jamais où je vais, et ça me plaît. »',f:1,m:'Au confessionnal, t’as dit que ne pas savoir où tu vas avec {A}, ça te plaît',s:[]},
 {t:'« {B}. Avec [B:lui|elle], je n’ai pas besoin de jouer un rôle. »',f:1,m:'Au confessionnal, t’as choisi la personne avec qui tu ne joues pas de rôle',s:[]},
 {t:'« Mon ex. Ça m’a fait plus d’effet que prévu. »',f:2,r:1,m:'Au confessionnal, t’as reconnu que ton ex te faisait encore de l’effet',s:[]},
 {t:'« Personne. Je voudrais juste cinq minutes de silence. »',d:2,m:'Au confessionnal, t’as demandé cinq minutes de silence',s:[]}]},
/* 9. Le miroir : l'autre vient de tout dire, et toi ? */
{h:'quand {A} t’a demandé de quoi t’avais parlé avec ton ex',avant:[['O','content','C’est bon, on coupe les caméras ?'],['C','fier','Bien sûr, Bob.'],['','','Au plafond, une petite lumière rouge continue de clignoter.'],['lieu','chambre'],['entre','A','gene'],['','','En fin d’après-midi, {A} t’attend devant ta chambre.'],['A','gene','Tout à l’heure, j’ai vu ton message, et je n’ai pas répondu. Je te dois une explication.'],['A','triste','L’émission veut diffuser notre vidéo ce soir, devant toute la France. J’ai paniqué, alors j’ai disparu.'],['si',(p,J)=>p[2]==0,[['A','gene','T’avais dit oui pour la story. Mais pour la télé, je voulais d’abord te demander.']],[['si',(p,J)=>p[2]==2,[['A','sourire','J’ai dit non. Tu voulais que ça reste entre nous.']],[['A','sourire','Je n’ai rien publié. J’attends de savoir ce que tu veux.']]]]],['A','sourire','Voilà, je n’ai plus rien à cacher. Et toi, avec ton ex, vous avez parlé de quoi ?']],
ctx:'{A} avait disparu parce que l’émission veut diffuser votre vidéo ce soir.',q:'{A} vient de tout te dire. À ton tour : tu lui racontes quoi de ta discussion avec ton ex ?',o:[
 {t:'Tout. Même la deuxième chance.',f:3,p:1,m:'À {A}, t’as tout raconté, même la deuxième chance que ton ex te proposait',s:[['A','triste','Ça pique. Mais merci de me l’avoir dit.']]},
 {t:'« On a parlé de notre rupture, c’est tout. »',f:-3,p:-1,m:'{A} venait de tout te dire. Toi, t’as répondu « c’est tout ». Ce n’était pas tout',s:[['A','sourire','D’accord. Je te crois.']]},
 {t:'« Je te le dirai quand j’aurai compris ce que je ressens. »',d:1,f:1,m:'À {A}, t’as dit que tu parlerais quand tu saurais ce que tu ressens',s:[['A','gene','D’accord. Je ne vais pas dormir de la nuit, mais d’accord.']]},
 {t:'« D’abord, dis-moi ce que t’attends de nous. »',r:2,p:1,f:-1,m:'{A} t’a posé une question. T’as répondu en demandant ce qu’[A:il|elle] attendait de vous',s:[['A','choc','C’est moi qui posais la question. Bien joué.']]}]},
/* 10. L'aveu : la faute de l'autre */
{h:'quand {B} t’a avoué son message',avant:[['lieu','plateau'],['','','Il est dix-neuf heures. La production a installé un détecteur de mensonges sur le plateau.'],['O','choc','Mais… c’est mon grille-pain !'],['C','neutre','Chut. Eux, ils ne le savent pas.'],['lieu','plateau'],['B','triste','Attendez. Pas la peine de le brancher. C’est moi qui ai écrit à ton ex.'],['si',(p,J)=>p[0]==0,[['B','gene','Ce matin, quand t’as suivi {A} sur la terrasse, je me suis dit que j’avais eu raison d’avoir peur.']]],['si',(p,J)=>p[0]==1,[['B','gene','Et ce matin, t’as choisi mes crêpes. J’ai eu honte de ne rien te dire.']]],['si',(p,J)=>p[0]==2,[['B','gene','Ce matin, on a mangé tous les trois. Moi, je n’arrivais même pas à te regarder.']]],['si',(p,J)=>p[0]==3,[['B','gene','Ce matin, tu voulais juste un café. Moi, j’ai cru que tu m’évitais.']]],['B','triste','Je commence à m’attacher. J’avais peur que tu repartes avec ton ex. J’aurais dû te le demander à toi.']],
q:'{B} t’avoue avoir écrit à ton ex dans ton dos, par peur de te perdre. Tu lui réponds quoi ?',o:[
 {t:'« Je comprends ta peur. Mais pourquoi tu ne m’en as pas parlé ? »',e:2,p:1,m:'À {B} qui t’avait caché quelque chose, t’as demandé pourquoi',s:[['B','triste','Parce que j’avais peur de la réponse.']]},
 {t:'« T’as dépassé une limite. J’ai besoin de temps. »',f:1,d:2,m:'À {B} qui t’avait caché quelque chose, t’as posé une limite',s:[['B','triste','Je comprends. Prends tout le temps qu’il te faut.']]},
 {t:'« Au fond, ça me touche que tu tiennes à moi. »',r:2,e:1,p:-1,m:'{B} a agi dans ton dos. T’as surtout retenu qu’[B:il|elle] tenait à toi',s:[['B','choc','Sérieux ? J’avais préparé trois pages d’excuses.']]},
 {t:'« On en parlera plus tard. Pas devant les caméras. »',p:-2,d:1,m:'L’aveu de {B}, t’as voulu en parler plus tard',s:[['B','gene','D’accord. Plus tard.']]}]},
/* 11. Le reproche : défense, écoute ou silence */
{h:'quand {A} t’a fait un reproche devant tout le monde',avant:[['','','Le grille-pain éjecte deux tartines.'],['O','content','Ça veut dire que c’est vrai ?'],['C','blase','Ça veut dire qu’on n’a plus de budget.'],['lieu','plateau'],['si',(p,J)=>p[9]==0,[['A','triste','Toi, tu m’as tout raconté sur ton ex. Mais pour nous deux, je ne sais toujours pas ce que tu veux.']],[['A','triste','Tout le monde vient de s’expliquer. Mais pour nous deux, je ne sais toujours pas ce que tu veux.']]]],
q:'Devant tout le monde, {A} te reproche de ne pas dire ce que tu veux, pour vous deux. Ta première réaction ?',o:[
 {t:'« T’as raison. J’ai du mal avec ça. »',e:1,f:2,m:'Face à un reproche en public, t’as reconnu ta part',s:[['A','sourire','Merci. C’est tout ce que je voulais entendre.']]},
 {t:'« Ah bon ? Donne-moi un exemple. »',p:1,e:-1,m:'Face à un reproche, t’as demandé un exemple',s:[['A','gene','Là, par exemple. Tu viens de répondre par une question.']]},
 {t:'« Toi, tu disparais deux heures, et c’est moi le problème ? »',p:2,e:-2,m:'Face à un reproche, t’as ressorti les deux heures de silence de {A}',s:[['A','blase','D’accord. Un partout.']]},
 {t:'Je ne dis rien. Ce n’est pas le moment.',p:-2,d:1,m:'Face à un reproche en public, t’as gardé le silence',s:[['','','Personne ne parle. On entend le grille-pain refroidir.']]}]},
/* 12. Le choix final */
{h:'au moment du choix final',avant:[['lieu','ceremonie'],['son','coeur'],['','','Il est vingt-deux heures. C’est la cérémonie, et c’est le moment de choisir.'],['C','fier','Avant de choisir, tu vas revoir deux moments de ta journée. Et il n’y a que toi qui verras les images.'],['O','content','Le montage de la honte ! C’est ma partie préférée !'],['montage'],['lieu','ceremonie'],['entre','A','gene'],['entre','B','gene'],['','','Une suite, vingt-quatre heures. Tout le monde te regarde.']],
q:'Après tout ce qui s’est passé, avec qui tu pars pour vingt-quatre heures ?',o:[
 {t:'{A}. J’ai envie de voir où ça va.',fin:'A',m:'',s:[]},{t:'{B}. On a encore des choses à se dire.',fin:'B',m:'',s:[]},{t:'Mon ex. J’ai besoin d’en avoir le cœur net.',fin:'E',m:'',s:[]},{t:'Personne. La suite est pour moi.',fin:'S',m:'',s:[]}]}],
/* Le montage de la honte : uniquement de vraies paroles de la partie. [test, moment 1, image 1, moment 2, image 2, le mot de Charline] */
honte:[
[p=>p[9]==1&&p[10]==1,'À {A}, à propos de ton ex','« On a parlé de notre rupture, c’est tout. »','À {B}, une heure plus tard','« T’as dépassé une limite. »','Les limites, c’est surtout pour les autres.'],
[p=>p[9]==1&&(p[3]==2||p[5]==1),'Quand {A} ne répond pas','Tu veux comprendre. Tout de suite.','Quand {A} te pose une question','« On a parlé de notre rupture, c’est tout. »','La transparence, chez toi, c’est une vitre sans tain.'],
[p=>p[7]==2&&p[8]==2,'Dans le couloir, à ton ex','« Tu comptes pour moi, mais c’est fini. »','Au confessionnal, dix minutes plus tard','« Mon ex. Ça m’a fait plus d’effet que prévu. »','C’est fini. Mais pas trop.'],
[p=>p[7]==0&&p[8]<2,'Dans le couloir, à ton ex','« J’y pense aussi. »','Au confessionnal, à propos de quelqu’un d’autre','Un prénom. Et ce n’est pas celui de ton ex.','Il va falloir agrandir la suite.'],
[p=>p[2]==2&&p[6]==2,'À {A}, à propos de votre vidéo','« Garde-la pour nous. »','À ton ex, devant dix caméras','« Ce que t’as à me dire, dis-le ici. »','La vie privée, c’est sacré. Surtout la sienne.'],
[p=>p[4]==0&&p[11]==3,'À {B}, dans la cuisine','« Tu veux m’en parler ? »','Sur le plateau, quand c’est ton tour','Rien. Pas un mot.','Tu fais parler tout le monde. Sauf toi.'],
[p=>p[3]==1&&p[5]==1,'Dans la cuisine','« Il y a sûrement une raison. »','Une demi-heure plus tard','« Je vais lui demander en face. »','La confiance a tenu une demi-heure. C’est un record.'],
[p=>p[8]==3&&(p[1]==1||p[2]==3),'Sur la terrasse, à {A}','« Et nous, dans tout ça ? »','Au confessionnal','« Personne. Je voudrais juste cinq minutes de silence. »','De l’amour, oui. Mais loin.'],
[p=>p[10]==2&&p[5]==1,'Quand tu soupçonnes {A}','« Je vais lui demander en face. »','Quand c’est {B} qui avoue','« Au fond, ça me touche. »','La justice est la même pour tous. Sauf pour les gens qui font des crêpes.'],
[p=>p[0]==2&&p[8]<2,'Au petit-déjeuner','« Et si on mangeait tous les trois ? »','Au confessionnal','Un seul prénom.','Le petit-déj à trois, c’était donc de la figuration.']],
propre:[['O','choc','On n’a rien trouvé ?'],['C','blase','Rien. Six heures d’images, et pas une seule contradiction.'],['C','fier','Qui a laissé entrer quelqu’un d’équilibré dans cette émission ?']],
/* La révélation */
revele:[['lieu','regie'],
['O','content','Bon, c’est fini ? Je peux débrancher ?'],
['C','neutre','Attends. Depuis ce matin, on note tout ce qui se passe.'],
['O','content','Pour savoir qui lui plaît ?'],
['C','fier','Non, Bob. Pour savoir comment cette personne aime.'],
['titre','Et toi, tu aimes comment ?','Pendant que tu choisissais les autres, tes choix parlaient de toi.']],
/* La scène bonus, après le profil */
suite:[
['lieu','chambre'],['son','vibre'],
['tel','Vingt-trois heures quarante-sept. Ton téléphone s’allume. C’est un numéro inconnu.',[['Numéro inconnu','Alors, cette première soirée ?'],['Numéro inconnu','photo'],['Numéro inconnu','Kelly et ton ex. Trois semaines avant le tournage.']]],
['lieu','regie'],
['O','peur','Qui a sorti cette photo du dossier ?'],
['C','neutre','Quel dossier, Bob ?'],
['','','Charline ouvre la fiche de Kelly.'],
['C','peur','Kelly n’a jamais passé le casting.'],
['titre','À suivre','Épisode 2 : qui a invité Kelly ?']],
fins:{
Aoui:{n:'Le coup de cœur',t:'Tu pars avec {A}',s:[['A','sourire','J’ai une condition. Ce soir, les téléphones restent en silencieux.'],['O','content','Oh, c’est mignon.'],['C','neutre','Je leur donne trois mois.'],['O','content','C’est ce que ta mère disait de nous !']]},
Anon:{n:'Un secret dans la valise',t:'Tu pars avec {A}, et avec un secret',s:[['si',(p,J)=>p[9]==1,[['A','gene','Avant d’y aller… la production m’a fait écouter ta discussion avec ton ex.'],['A','triste','On t’a proposé de recommencer. Pourquoi tu ne me l’as pas dit ?']]],['','','La porte de la suite se referme. Vous avez vingt-quatre heures, et une longue conversation devant vous.']]},
Boui:{n:'La deuxième fournée',t:'Tu pars avec {B}',s:[['B','rire','Attends… il y a une cuisine dans la suite ?'],['C','fier','Vingt-quatre heures de crêpes. Bon courage.']]},
Bnon:{n:'On repart de zéro',t:'Tu pars avec {B}, et on repart de zéro',s:[['si',(p,J)=>p[10]==3,[['B','gene','Tu voulais en parler plus tard. On commence par le dîner ?']],[['B','gene','Merci de me laisser une chance de t’expliquer.'],['B','sourire','J’ai tout à refaire, je sais. Alors je commence par le dîner.']]]]},
E:{n:'Le grand retour',t:'Tu pars avec ton ex',s:[['si',p=>p[7]==2,[['E','gene','J’ai entendu ce que tu m’as dit. On peut juste parler.']],[['E','sourire','Cette fois, c’est toi qui parles, et moi, j’écoute.']]],['C','neutre','Saison deux. Mêmes acteurs.'],['O','content','Moi, j’aime bien les rediffusions.']]},
S:{n:'Enfin la paix',t:'Tu pars avec toi',s:[['','','Un lit immense, un jacuzzi, un panier de fruits. Tu fermes la porte à clé.'],['O','gene','On a le droit de faire ça ?'],['C','fier','Oui, Bob. J’y pense depuis dix-sept ans.']]}},
axes:[
 {k:'r',n:'Besoin d’être rassuré',l:['Un silence, pour toi, c’est juste un silence','Tu guettes un peu, comme tout le monde','Un silence, et tu cherches déjà ce qu’il cache']},
 {k:'d',n:'Besoin d’air',l:['Tu restes, même quand ça chauffe','Tu gardes une porte entrouverte','Pour être bien à deux, il te faut du temps sans personne']},
 {k:'p',n:'Parler quand ça coince',l:['Quand ça coince, tu te tais, et tu laisses passer','Ça dépend des jours, et de la personne','Quand ça coince, tu vas voir, et tu demandes']},
 {k:'e',n:'Écoute',l:['Tu réponds vite, parfois avant d’avoir tout entendu','T’écoutes, avec des coupures','Avec toi, les gens finissent leurs phrases']},
 {k:'f',n:'Franchise',l:['Tu ne mens pas, tu gardes certaines choses pour toi','Tu dis presque tout','Tu le dis, même quand ça ne t’arrange pas']}],
/* w : ce qui compose le profil */
profils:{
radar:{w:{r:1},n:'Le radar',v:'Tu veux de l’amour, avec le suivi du colis en temps réel.',b:'Tu remarques tout. Quand quelqu’un va mal, tu le vois avant tout le monde.',c:'Ce qui te fait mal, c’est moins le silence que de ne pas savoir ce qu’il veut dire. Alors tu cherches.',e:'Quand tu cherches une réponse, c’est pour comprendre l’autre, ou pour calmer ton inquiétude ?'},
sortie:{w:{d:1},n:'La porte entrouverte',v:'Tu veux bien vivre à deux. Avec chacun son étage.',b:'Tu ne colles pas, tu respires, et tu laisses respirer.',c:'Prendre de l’air, c’est ta façon de rester. Mais en face, on voit surtout quelqu’un qui s’éloigne.',e:'La dernière fois que t’as pris de la distance, est-ce que l’autre savait que t’allais revenir ?'},
avocat:{w:{e:-.71,p:-.71},n:'Le coffre-fort',v:'« Non mais ça va. » Ça n’allait pas.',b:'Tu ne dramatises pas, et tu ne mets pas d’huile sur le feu.',c:'Quand ça devient sensible, tu coupes court. Ça évite la dispute, mais aussi tout ce qu’il y avait derrière.',e:'C’est quoi, le truc que tu n’as jamais dit et que tout le monde aurait dû deviner ?'},
dossier:{w:{f:-1},n:'Le dossier confidentiel',v:'Tu n’as pas menti. T’as juste oublié d’en parler. Plusieurs fois.',b:'Tu sais garder un secret, et tu fais attention à ne pas blesser.',c:'Tu protèges les autres d’une vérité gênante. Et au passage, tu te protèges aussi un peu.',e:'Si l’autre l’apprenait demain par quelqu’un d’autre, tu regretterais quoi ?'},
megaphone:{w:{f:.71,e:-.71},n:'Le mégaphone',v:'Tu dis tout. Écouter, c’est prévu dans la prochaine mise à jour.',b:'Avec toi, on sait toujours où on en est.',c:'Dire ce que tu penses, tu sais faire. Laisser l’autre finir sa phrase, c’est l’autre moitié du travail.',e:'C’est quoi, la dernière chose que l’autre t’a apprise sur ce qu’il ressent ?'},
roc:{w:{p:.45,e:.45,f:.45,r:-.45,d:-.45},n:'Le roc vue mer',v:'T’es stable. C’est tellement rare que c’en est suspect.',b:'Tu parles, t’écoutes, tu restes. Tu sors de quel laboratoire ?',c:'À force de te voir tenir bon, on oublie de te demander comment tu vas. Et toi, tu ne le signales pas.',e:'Qui s’occupe de toi, quand c’est toi qui ne vas pas bien ?'},
eponge:{w:{e:.71,r:.71},n:'L’éponge',v:'Tu consoles les gens qui t’ont fait pleurer.',b:'On se sent compris avec toi. C’est rare, et ça ne s’apprend pas.',c:'Tu prends soin des autres, et une petite voix espère qu’en échange, ils vont rester.',e:'Qu’est-ce que tu demandes, toi, sans attendre qu’on le devine ?'},
funambule:{w:null,n:'Le funambule',v:'Ni trop près, ni trop loin. Tu fais ça sans filet.',b:'Tu t’adaptes à la situation, et tu n’as pas un seul réflexe pour tout.',c:'Aucune tendance ne ressort nettement de tes choix. T’es difficile à lire, et ça doit rendre des gens fous.',e:'Est-ce que tu t’adaptes parce que t’en as envie, ou pour éviter les vagues ?'}}
};
