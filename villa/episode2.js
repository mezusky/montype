/* Villa Mon type, épisode 2 : la confiance. Même format que l'épisode 1.
   {X} : la personne avec qui tu as fini l'épisode 1 (ou, si tu as choisi la suite en solo, celle qui te plaisait le plus au confessionnal).
   ['si', (p,J) => test, ...] : J.X vaut 'A', 'B' ou 'E' ; J.solo : tu as choisi la suite en solo.
   LE TEST CACHÉ : c confiance de départ, v besoin de vérifier, j jalousie ressentie, l limites, g réparer après une blessure. */
window.EPISODE2={n:2,
roles:{A:'ton flirt',B:'ton autre crush',K:'candidate ?',E:'ton ex',C:'productrice',O:'son mari'},
debut:[
['titre','Villa Mon type','Épisode 2 : qui a invité Kelly ?'],
['lieu','chambre'],
['','','Il est vingt-trois heures quarante-sept. Tout le monde dort à la villa. Enfin, presque.'],
['si',(p,J)=>J.solo,[['','','La suite est à toi. Un lit immense, un panier de fruits, et personne pour voler la couette.']],[['entre','X','rire'],['','','Tu partages la suite avec {X}, qui cherche le bouton du jacuzzi depuis dix minutes.'],['X','rire','J’ai appuyé partout. Je crois que j’ai arrosé le jardin.']]]],
choix:[
/* 0. La photo : partager, vérifier ou garder pour soi */
{h:'devant la photo de Kelly et de ton ex',ctx:'Il est presque minuit. Un numéro inconnu t’envoie une photo de Kelly, une candidate, avec ton ex.',avant:[['son','vibre'],['tel','Ton téléphone s’allume. C’est un numéro inconnu.',[['Numéro inconnu','photo'],['Numéro inconnu','Kelly et ton ex. Trois semaines avant le tournage.']]],['','','Kelly, la candidate qui sait tout sur tout le monde. À table avec {E}, ton ex. Avant l’émission.'],['si',(p,J)=>J.solo,[['entre','X','sourire'],['','','On frappe. C’est {X}, qui a vu de la lumière sous ta porte.'],['X','sourire','Tout va bien ? T’as une tête à regarder ton relevé de compte.']],[['X','gene','Tout va bien ? T’as une tête à regarder ton relevé de compte.']]]],
q:'Kelly et ton ex se connaissaient avant l’émission. {X} te regarde. Ton premier réflexe ?',o:[
 {t:'Je montre la photo à {X}.',c:2,m:'Devant la photo de Kelly et de ton ex, t’as tout de suite partagé l’info avec {X}',s:[['si',(p,J)=>J.X=='E',[['E','choc','Ah. Cette photo. Oui, on a dîné ensemble. Je t’explique, mais pas ici. Y a des micros.']],[['X','choc','Attends… ils se connaissaient ?']]]]},
 {t:'Je zoome. Je veux voir chaque détail.',v:2,m:'Devant la photo de Kelly et de ton ex, t’as zoomé pour voir chaque détail',s:[['','','Deux verres. Une addition. Et sur la table, un badge, posé à l’envers.']]},
 {t:'Je réponds au numéro : « T’es qui ? »',v:1,l:1,m:'Au numéro inconnu qui t’envoyait une photo, t’as demandé qui c’était',s:[['tel','La réponse arrive tout de suite.',[['Numéro inconnu','Quelqu’un qui commence à t’aimer bien. C’est bien le problème.']]]]},
 {t:'Je dis que c’est rien, et je réfléchis de mon côté.',c:-2,l:1,m:'Avec une photo louche dans la main, t’as dit à {X} que c’était rien',s:[['X','sourire','D’accord. Mais ton « rien » fait beaucoup de bruit.']]}]},
/* 1. La comparaison : ce qui pique vraiment */
{h:'pour dire ce qui te dérangeait dans la photo',avant:[['son','vibre'],['tel','Un deuxième message arrive.',[['Numéro inconnu','Demande-leur comment ils se sont rencontrés.']]],['lieu','regie'],['O','peur','C’est qui, ce numéro ?'],['C','neutre','C’est ce que je voudrais savoir. Et arrête de transpirer sur la console, Bob.'],['lieu','chambre'],['entre','X','gene']],
q:'Tu regardes encore la photo. Ce qui te dérange le plus, au fond, c’est quoi ?',o:[
 {t:'Que mon ex ait peut-être eu quelqu’un aussi vite.',j:3,m:'Ce qui t’a fait mal dans la photo, c’est l’idée que ton ex ait eu quelqu’un aussi vite',s:[['C','neutre','Un ex, c’est comme un vieux manteau. T’en veux plus, mais tu veux pas le voir sur quelqu’un d’autre.']]},
 {t:'Que Kelly me parle tous les jours sans m’avoir rien dit.',c:-2,g:-1,m:'Ce qui t’a dérangé dans la photo, c’est le silence de Kelly',s:[['C','fier','Trois jours, et pas une fuite. Moi, avec ma sœur, je tiens onze minutes.']]},
 {t:'Qu’on essaie de me faire réagir avec une photo.',l:2,j:-1,m:'Ce qui t’a dérangé dans la photo, c’est qu’on essaie de te faire réagir',s:[['','','Bonne question, d’ailleurs. Qui a pris cette photo ?']]},
 {t:'De pas savoir ce qui s’est vraiment passé.',v:2,m:'Ce qui t’a dérangé dans la photo, c’est de pas savoir',s:[['','','Deux verres, une table, et mille possibilités. Ton cerveau les essaie toutes.']]}]},
/* 2. Le téléphone de l'autre : la frontière */
{h:'devant le téléphone de {X}',avant:[['lieu','chambre'],['entre','X','sourire'],['X','sourire','Je vais me passer de l’eau sur le visage. Deux minutes.'],['lieu','chambre'],['son','vibre'],['tel','{X} a laissé son téléphone sur le lit. L’écran s’allume, juste devant toi.',[['Kelly','Surtout, lui dis rien pour l’instant.']]]],
q:'Le téléphone de {X} est devant toi, avec un message de Kelly. Et ce message parle de toi. Tu fais quoi ?',o:[
 {t:'J’attends son retour, et je pose la question.',c:2,l:1,m:'Le téléphone de {X} parlait de toi. T’as attendu son retour pour poser la question',s:[['entre','X','gene'],['X','gene','Kelly m’a demandé si tu dormais. Elle veut t’expliquer un truc elle-même. J’en sais pas plus.']]},
 {t:'Je lis ce qui s’affiche, sans toucher.',v:1,m:'Sur le téléphone de {X}, t’as lu ce qui s’affichait, sans toucher',s:[['tel','Un deuxième message s’affiche.',[['Kelly','Je veux lui expliquer moi-même.']]],['O','content','Lire sans toucher, c’est comme un musée.']]},
 {t:'Il est pas verrouillé. J’ouvre la conversation.',v:3,c:-2,l:-2,m:'T’as ouvert la conversation sur le téléphone de {X}',s:[['tel','La suite du message est là.',[['Kelly','Je veux lui expliquer moi-même.']]],['entre','X','blase'],['X','blase','T’aurais pu demander. Je te l’aurais montré.'],['O','gene','Techniquement, c’était ouvert.'],['C','blase','Ta bouche aussi, Bob.']]},
 {t:'Je sors. C’est Kelly que je veux voir.',l:1,c:-1,j:1,m:'Après le message de Kelly, t’as pas attendu {X} : t’as filé la chercher',s:[['','','Sa chambre est vide. Le lit est fait. Il reste juste un verre, avec un petit parapluie.']]}]},
/* 3. Croire quelqu'un qui a déjà menti */
{h:'quand {B} t’a dit avoir vu Kelly pleurer',avant:[['lieu','cuisine'],['','','Il est minuit. Dans la cuisine, quelqu’un cuisine beaucoup trop tard.'],['B','gene','J’arrivais pas à dormir. J’en suis à dix-sept crêpes.'],['B','triste','Faut que je te dise. Hier, j’ai vu Kelly sortir de la régie. Elle pleurait. Elle m’a dit que c’était les oignons.'],['O','peur','Y a pas d’oignons, en régie.'],['C','neutre','Non, Bob. Y en a pas.'],['lieu','cuisine'],['entre','B','gene']],
q:'{B} t’a déjà caché un message, ce soir. Et maintenant, [B:il|elle] dit avoir vu Kelly pleurer. Tu réagis comment ?',o:[
 {t:'« Je te crois. Raconte-moi. »',c:2,g:2,m:'{B} t’avait déjà caché quelque chose. T’as quand même dit « je te crois »',s:[['B','sourire','Merci. Je pensais que ça prendrait plus de crêpes.']]},
 {t:'« Pourquoi tu me le dis que maintenant ? »',c:-1,g:-1,v:1,m:'À {B} qui t’apportait une info, t’as demandé pourquoi si tard',s:[['B','gene','Parce que j’ai déjà gardé un secret de trop aujourd’hui.']]},
 {t:'« Quelqu’un d’autre l’a vue ? »',v:2,c:-1,m:'À {B} qui t’apportait une info, t’as demandé s’il y avait un autre témoin',s:[['B','gene','La poêle. Mais elle parlera pas.']]},
 {t:'« Merci. Elle m’en parlera si elle en a envie. »',v:-2,l:1,c:1,m:'Kelly pleurait. T’as préféré lui laisser le choix de t’en parler',s:[['B','sourire','T’es quelqu’un de bien. Tiens, la dix-huitième est pour toi.']]}]},
/* 4. Lisbonne : la peur de perdre sa place */
{h:'quand t’as appris le départ de {A}',avant:[['lieu','terrasse'],['entre','A','gene'],['','','Sur la terrasse, {A} est au téléphone, et parle tout bas.'],['A','gene','Lisbonne, dans dix jours ? D’accord. Non, j’ai encore rien dit.'],['','','{A} raccroche en te voyant. Ce matin, ce départ, c’était pour plus tard. Plus maintenant.']],
q:'{A} part trois mois à Lisbonne dans dix jours, et tu l’apprends par hasard. Tu dis quoi ?',o:[
 {t:'« Pourquoi tu me l’as pas dit tout de suite ? »',c:-1,l:1,m:'Le départ de {A}, t’aurais voulu l’apprendre autrement, et tu l’as dit',s:[['A','triste','On me l’a confirmé il y a cinq minutes. Je cherchais comment te le dire sans que ça ressemble à une fin.']]},
 {t:'« Et moi, je suis où, dans tout ça ? »',j:2,m:'{A} partait à Lisbonne. T’as demandé où était ta place',s:[['A','gene','Quelque part entre ma valise et ma trouille.']]},
 {t:'« Tu pars avec qui ? »',j:2,v:2,m:'{A} partait à Lisbonne. T’as d’abord demandé avec qui',s:[['A','rire','Avec un photographe de soixante-deux ans. Il s’appelle Gérard. Il ronfle.']]},
 {t:'« Et toi, t’as envie d’y aller ? »',j:-2,c:2,m:'{A} partait à Lisbonne. T’as demandé si ça lui faisait envie',s:[['A','choc','On me demande toujours si je peux. Jamais si j’ai envie. Oui. Et ça me fait peur.']]}]},
/* 5. La parole de l'ex, sans preuve */
{h:'quand ton ex a juré qu’il s’était rien passé',avant:[['lieu','piscine'],['entre','E','gene'],['','','Au bord de la piscine, {E} t’attend. Loin des micros.'],['E','gene','La photo, oui, c’est vrai. On a dîné ensemble. Une fois.'],['E','triste','Il s’est rien passé. Elle voulait que je lui parle de toi. Je te le jure.']],
q:'Ton ex te jure qu’il s’est rien passé avec Kelly. T’as que sa parole. Tu réponds quoi ?',o:[
 {t:'« D’accord. Elle voulait savoir quoi, sur moi ? »',c:2,j:-1,m:'Ton ex t’a juré qu’il s’était rien passé. Tu l’as [E:cru|crue]',s:[['E','gene','Tout. Ce qui te fait rire. Ce qui te fait partir.']]},
 {t:'« Vous vous êtes revus, après ? »',j:2,v:1,m:'Ton ex t’a juré qu’il s’était rien passé. T’as demandé s’ils s’étaient revus',s:[['E','gene','Ici. Dans la piscine. Avec toi à côté, et une rose dans la main.']]},
 {t:'« Montre-moi vos messages. »',v:3,c:-1,m:'Ton ex t’a juré qu’il s’était rien passé. T’as demandé à voir les messages',s:[['E','blase','Tiens. « Vous préférez le poisson ou la viande ? » Voilà. C’est torride.']]},
 {t:'« Vous avez parlé de moi sans moi. C’est ça, le problème. »',l:3,m:'À ton ex, t’as dit que le problème, c’était d’avoir parlé de toi sans toi',s:[['E','triste','T’as raison. Ça, j’ai rien pour me défendre.']]}]},
/* 6. La porte de la régie : écouter, entrer, prouver */
{h:'derrière la porte de la régie',avant:[['lieu','piscine'],['E','triste','Et il y a autre chose. Je lui ai donné un truc à toi. J’aurais jamais dû.'],['son','sirene'],['C','neutre','Kelly est demandée en régie. Tout de suite.'],['lieu','couloir'],['','','Tu cours. Derrière la porte de la régie, ça crie.'],['','','« Tu savais très bien pourquoi on t’a fait venir ! » Ça, c’est la voix de Bob.'],['','','« C’est pas pareil quand on connaît les gens ! » Et ça, c’est Kelly.']],
q:'Kelly et Bob se disputent derrière la porte, et t’as entendu ton prénom. Tu fais quoi ?',o:[
 {t:'J’entre. Ça me concerne.',l:2,v:-1,m:'Derrière une porte, on parlait de toi. Et t’as poussé la porte',s:[['','','Grand silence. Bob cache un dossier derrière son dos. Il dépasse des deux côtés.']]},
 {t:'J’écoute encore un peu.',v:2,c:-1,m:'Derrière une porte, on parlait de toi. T’as écouté encore un peu',s:[['','','« Ce message vocal, il est pas à nous ! » crie Kelly. Quel message vocal ?']]},
 {t:'J’enregistre avec mon téléphone, au cas où.',v:3,c:-2,m:'Derrière une porte, on parlait de toi. T’as enregistré, au cas où',s:[['','','Douze secondes d’enregistrement. On entend surtout Bob manger des chips.']]},
 {t:'J’attends Kelly dehors.',c:1,l:1,v:-2,m:'Derrière une porte, on parlait de toi. T’as attendu Kelly dehors',s:[['entre','K','choc'],['K','choc','Ah. T’es là. Bon. Au moins, ça m’évite de chercher par où commencer.']]}]},
/* 7. L'aveu de Kelly */
{h:'quand Kelly t’a avoué qu’on la payait',avant:[['lieu','terrasse'],['','','Sur la terrasse, Kelly enlève son micro, et le pose sur la table. Elle a plus du tout la même voix.'],['K','coeur','La photo, c’est moi qui te l’ai envoyée.'],['K','coeur','Je suis pas candidate. Bob me paie pour faire parler les gens. Et ton ex, je l’ai [E:rencontré|rencontrée] pour préparer son arrivée.'],['O','peur','Charline, je peux tout expliquer.'],['C','blase','Alors explique. Lentement. Je note.'],['lieu','terrasse'],['entre','K','coeur']],
q:'Depuis le premier jour, on payait Kelly pour te faire parler. Et c’est elle qui te l’avoue. Ta première réaction ?',o:[
 {t:'« Pourquoi t’as changé d’avis ? »',g:2,c:1,m:'Kelly t’a avoué qu’on la payait. T’as voulu comprendre pourquoi elle avait changé d’avis',s:[['K','coeur','Au début, vous étiez des prénoms sur une fiche. Et puis {B} a écrit ce message, les mains tremblantes. Et j’ai plus pu.']]},
 {t:'« Y a eu un seul moment de vrai, entre nous ? »',c:-1,g:-1,j:1,m:'Kelly t’a avoué qu’on la payait. T’as demandé ce qui avait été vrai',s:[['K','gene','Oui. Ton fou rire devant la première crêpe. Ça, je l’ai mis dans aucun rapport.']]},
 {t:'« T’as répété quoi, exactement ? »',v:2,l:1,m:'Kelly t’a avoué qu’on la payait. T’as demandé la liste de ce qu’elle avait répété',s:[['K','gene','Ton café préféré. Tes peurs. Et le fait que tu parles aux plantes.']]},
 {t:'« Laisse-moi cinq minutes. »',l:2,g:-1,m:'Kelly t’a avoué qu’on la payait. T’as demandé cinq minutes',s:[['','','Kelly s’assoit par terre, à trois mètres. Elle dit rien. Elle attend.']]}]},
/* 8. Le message vocal : ce qui t'appartient */
{h:'quand t’as découvert le message vocal',avant:[['lieu','confess'],['entre','K','coeur'],['K','coeur','Il y a pire. Ton ex m’a donné un message vocal de toi. Juste après votre rupture.'],['','','Une minute dix-huit. Tu te souviens très bien de cette nuit-là.'],['K','coeur','Ils voulaient le passer demain, devant tout le monde. J’ai dit non. Voilà pourquoi Bob criait.']],
q:'C’est un message intime, envoyé un soir où t’allais mal. Il sera pas diffusé : ça, c’est réglé. Et toi, là, tu veux quoi ?',o:[
 {t:'Le réécouter, avant de décider.',v:2,m:'Ton vieux message vocal, t’as voulu le réécouter avant de décider',s:[['','','« Tu peux rester au téléphone deux minutes ? J’arrive pas à dormir. » Tu coupes. Tu connais la suite.']]},
 {t:'Qu’on l’efface. Maintenant.',l:3,m:'Ton vieux message vocal, t’as demandé qu’on l’efface tout de suite',s:[['K','coeur','On y va. Et je lâche pas Bob avant que ce soit fait.']]},
 {t:'Comprendre pourquoi mon ex l’a donné.',g:2,c:1,m:'Ton ex avait donné ton message. T’as d’abord voulu comprendre pourquoi',s:[['K','gene','Demande-lui. Je crois que ça lui pèse plus qu’à moi.']]},
 {t:'Que Kelly reste un peu avec moi.',c:2,g:1,l:-1,m:'Dans un moment difficile, t’as laissé Kelly rester près de toi',s:[['','','Personne parle pendant un long moment. Et bizarrement, ça fait du bien.']]}]},
/* 9. Les excuses de l'ex */
{h:'devant les excuses de ton ex',avant:[['lieu','couloir'],['entre','E','triste'],['','','Il est une heure du matin. {E} t’attend dans le couloir.'],['E','triste','Kelly voulait un souvenir de nous deux. J’ai donné ce message, parce que c’est la dernière fois qu’on s’est vraiment parlé.'],['E','triste','J’ai pas réfléchi à ce que ça te ferait. Je te demande pardon.']],
q:'Ton ex te demande pardon d’avoir donné ton message. Sans excuse bidon. Tu réponds quoi ?',o:[
 {t:'« Je comprends. Mais ça m’a fait mal. »',g:2,l:1,m:'Aux excuses de ton ex, t’as répondu que tu comprenais, et que ça faisait mal quand même',s:[['E','triste','Je sais. Et j’essaierai pas de te dire que c’est rien.']]},
 {t:'« J’accepte tes excuses. Pour la confiance, on verra. »',g:1,c:-1,l:1,m:'T’as accepté les excuses de ton ex. La confiance, elle, tu l’as mise en attente',s:[['E','sourire','« On verra », je prends. C’est mieux que ce que je méritais.']]},
 {t:'« Commence par m’aider à récupérer les copies. »',v:2,m:'Aux excuses de ton ex, t’as répondu par une demande concrète : les copies',s:[['E','sourire','Il y en a une dans mon téléphone. Tiens. Efface-la toi-même.']]},
 {t:'« Merci. Mais là, j’ai besoin de distance. »',l:2,g:-2,m:'Aux excuses de ton ex, t’as répondu merci, et t’as demandé de la distance',s:[['E','triste','D’accord. Je dors dans la cuisine, si tu me cherches. Enfin… avec les crêpes.']]}]},
/* 10. Bob : qu'est-ce qu'il te faut pour croire une promesse */
{h:'pour croire la promesse de Bob',avant:[['lieu','plateau'],['','','Une heure et quart. Charline a réuni tout le monde sur le plateau.'],['C','neutre','J’ai retrouvé l’autorisation qui a fait entrer Kelly sans casting. Et j’ai lu la signature.'],['O','triste','C’est la mienne.'],['O','triste','Je voulais du vrai. À la télé, plus rien n’est vrai.'],['lieu','plateau'],['K','vexe','Nous, on est vrais, Bob.'],['C','triste','Pour une fois, j’ai rien de drôle à dire.'],['O','triste','Je diffuserai jamais ce message. Je te le promets.'],['lieu','plateau'],['entre','K','vexe']],
q:'Bob promet que ton message sera jamais diffusé. Il te faut quoi pour le croire ?',o:[
 {t:'Sa parole, devant tout le monde.',c:3,g:1,m:'Pour croire Bob, sa parole t’a suffi',s:[['O','triste','Tu l’as. Et chez moi, ma parole, c’est à peu près tout ce qui marche.']]},
 {t:'Voir le fichier disparaître, de mes yeux.',v:2,m:'Pour croire Bob, t’as voulu voir le fichier disparaître',s:[['O','gene','Regarde. Je clique. Voilà. Plus rien.'],['C','blase','Il a aussi effacé nos photos de vacances. C’est pas grave.']]},
 {t:'Un papier signé.',v:2,l:1,c:-1,m:'Pour croire Bob, t’as demandé un papier signé',s:[['O','gene','J’ai que cette serviette.'],['','','Il signe trois fois. Il y a une trace de crêpe à la place du tampon.']]},
 {t:'Qu’il dise à tous les autres ce qu’il a fait.',l:2,g:1,m:'À Bob, t’as demandé de dire la vérité à tout le monde',s:[['O','triste','Bon. Alors. {A}, {B}, asseyez-vous. Ça va prendre un moment.']]}]},
/* 11. Kelly : réparer, ou s'arrêter là */
{h:'pour décider de la suite avec Kelly',avant:[['','','Le fichier est effacé, et tout le monde l’a vu.'],['C','fier','Et puisqu’on aime les rediffusions, ce soir, le montage de la honte, c’est le tien, Bob.'],['clip','Bob, il y a trois semaines','« Kelly sera très discrète. »'],['clip','Kelly, le premier jour','« Deux rendez-vous avant midi ! »'],['O','gene','Au téléphone, elle parlait plus doucement.'],['lieu','cuisine'],['entre','B','gene'],['entre','K','gene'],['','','Une heure quarante. Kelly a sa valise à la main. Sur le plan de travail, il reste une crêpe froide.'],['K','gene','Elle est à quelqu’un ?'],['B','gene','Elle a connu des jours meilleurs.'],['K','coeur','On est deux.'],['K','gene','Si je reste, c’est comme les autres. Sans mission, sans oreillette. Mais si tu veux plus me parler, je comprends.']],
q:'Kelly t’a fait parler pour de l’argent. Puis elle a risqué sa place pour te prévenir. Tu veux quoi, avec elle ?',o:[
 {t:'« On repart de zéro. Mais vraiment. »',g:3,c:1,m:'Avec Kelly, t’as choisi de repartir de zéro',s:[['K','rire','Alors bonjour. Moi, c’est Kelly. Et je m’appelle vraiment Kelly.']]},
 {t:'« On peut se parler. Les confidences, ça attendra. »',g:1,l:1,c:-1,m:'Avec Kelly, t’as gardé le contact, sans les confidences',s:[['K','sourire','Ça me va. On commencera par la météo.']]},
 {t:'« D’abord, tu racontes tout aux autres. »',l:2,m:'Avant de pardonner à Kelly, t’as demandé qu’elle dise la vérité aux autres',s:[['K','gene','Demain matin. Au petit-déj. Je ferai le café, ça aidera.']]},
 {t:'« Merci pour la photo. Mais on s’arrête là. »',l:1,g:-3,m:'Avec Kelly, t’as dit merci, et t’as préféré t’arrêter là',s:[['K','coeur','Je comprends. Merci de me l’avoir dit en face.']]}]},
/* 12. L'innocent : la méfiance déborde-t-elle sur quelqu'un qui n'a rien fait ? */
{h:'devant le message avec un cœur',avant:[['lieu','chambre'],['','','Deux heures et quart. La villa est enfin calme.'],['si',(p,J)=>J.solo,[['entre','X','sourire'],['X','sourire','Je passais voir si t’avais pas déménagé.']],[['entre','X','sourire'],['X','sourire','Bon. Et si on dormait, maintenant ?']]],['son','vibre'],['tel','Le téléphone de {X} s’allume, juste sous tes yeux.',[['Un cœur rouge','C’est toujours bon pour dimanche ?']]],['entre','X','gene'],['X','gene','Ah. Tu veux savoir qui c’est ?']],
q:'Un cœur rouge écrit à {X}, à deux heures du matin : « C’est toujours bon pour dimanche ? » Tu réponds quoi ?',o:[
 {t:'« Oui. Je préfère demander qu’imaginer. »',c:1,j:1,m:'Un cœur sur le téléphone de {X}, à deux heures du matin. T’as préféré demander',s:[]},
 {t:'« Non. Tu me raconteras si t’en as envie. »',c:2,v:-2,j:-2,m:'Un cœur sur le téléphone de {X}, à deux heures du matin. T’as rien demandé',s:[]},
 {t:'« J’avoue, le cœur, il m’a fait un truc. »',j:3,m:'Un cœur sur le téléphone de {X}, à deux heures du matin. T’as avoué que ça piquait',s:[]},
 {t:'« Après cette nuit ? Montre-moi l’écran. »',v:3,c:-2,j:1,m:'Un cœur sur le téléphone de {X}, à deux heures du matin. T’as demandé à voir l’écran',s:[]}]}],
fin:[['X','rire','Regarde.'],['tel','{X} tourne l’écran. Le nom en entier, c’est « Maman ».',[['Maman ♥','Alors ? Est-ce qu’on aime le gratin, de ton côté ?']]],
['si',(p,J)=>J.solo,[['X','gene','J’ai dit que tu viendrais manger dimanche. En amis. Enfin, il y aura du gratin.']],[['X','gene','J’ai peut-être dit que tu viendrais manger dimanche.']]],
['son','vibre'],
['si',(p,J)=>J.X=='E',[['tel','Un dernier message arrive.',[['Maman ♥','J’ai aussi invité la fille de la voisine. On sait jamais.']]],['X','choc','Oh non.'],['O','content','Pourquoi elle invite la voisine ?'],['C','neutre','Certaines mères ont toujours un plan B.']],[['tel','Un dernier message arrive.',[['Maman ♥','J’ai rajouté une chaise pour ton ex. Vous vous entendez toujours bien ?']]],['X','choc','Oh non.'],['O','content','Pourquoi elle invite son ex ?'],['C','neutre','Certaines mères ont du mal à tourner la page.']]],
['O','content','La mienne, elle t’aimait beaucoup.'],
['C','blase','Bob. Le matin du mariage, elle m’a appelée pour me dire que je pouvais encore réfléchir.'],
['titre','À suivre','Épisode 3 : dimanche chez ses parents'],
['O','gene','Et cette nuit, on a appris quoi ?'],
['C','fier','Ce qu’il lui faut pour croire quelqu’un.']],
/* Les fins : ta relation avec Kelly */
fins:{K0:{n:'Bonjour, moi c’est Kelly',t:'Avec Kelly, on repart de zéro'},K1:{n:'On parle de la météo',t:'Avec Kelly, on y va doucement'},K2:{n:'La vérité au petit-déj',t:'Kelly dira tout aux autres'},K3:{n:'Une chaise vide',t:'Avec Kelly, on s’arrête là'}},
honte:[
[p=>p[2]==2&&p[8]==1,'Devant le téléphone de {X}','« Il est pas verrouillé. J’ouvre. »','Quand il s’agit de ton message','« Qu’on l’efface. Maintenant. »','Ton intimité, c’est un coffre-fort. Celle des autres, c’est un magazine.'],
[p=>p[6]==2&&p[5]==3,'À ton ex','« Vous avez parlé de moi sans moi. C’est ça, le problème. »','Derrière la porte de la régie','Tu enregistres. Sans prévenir personne.','Le respect, c’est important. Surtout quand la batterie est chargée.'],
[p=>p[4]==3&&p[12]==3,'À {A}, qui part trois mois','« Et toi, t’as envie d’y aller ? »','À {X}, qui reçoit un cœur','« Montre-moi l’écran. »','Libre de partir au Portugal. Pas de recevoir un message.'],
[p=>p[5]==2&&p[12]==1,'À ton ex, qui jure qu’il s’est rien passé','« Montre-moi vos messages. »','À {X}, avec un cœur à deux heures du matin','« Tu me raconteras si t’en as envie. »','Un ex, ça se vérifie. Un crush, ça se croit sur parole.'],
[p=>p[9]==3&&p[11]==0,'À ton ex, qui s’excuse','« J’ai besoin de distance. »','À Kelly, quarante minutes plus tard','« On repart de zéro. »','Le pardon, chez toi, ça dépend beaucoup de la valise.'],
[p=>p[0]==3&&p[4]==0,'À {X}, devant la photo','« C’est rien. »','À {A}, dix minutes plus tard','« Pourquoi tu me l’as pas dit tout de suite ? »','La règle du « tout de suite » marche dans un seul sens.'],
[p=>p[2]==0&&p[12]==3,'Devant le premier message sur le téléphone de {X}','T’attends son retour pour demander.','Devant le deuxième','« Montre-moi l’écran. »','La patience a tenu une nuit. Presque.'],
[p=>p[1]==0&&p[7]!=3&&p[12]!=2,'Devant la photo','Ce qui pique : ton ex avec quelqu’un d’autre.','Pendant ce temps-là','Ton ex est à trente mètres, dans un peignoir de l’émission.','La place était libre. Mais il fallait pas s’asseoir dessus.'],
[p=>p[10]==0&&(p[5]==2||p[3]==2),'À quelqu’un que t’as aimé','Tu demandes une preuve.','À Bob, qui a tout organisé','Sa parole te suffit.','Il faut dire qu’avec sa moustache, on lui donnerait le code de la carte.']]
};
Object.assign(EPISODE2,{
axes:[
 {k:'c',n:'Confiance de départ',l:['On gagne ta confiance, elle est pas fournie','Tu crois les gens, avec une petite réserve','Tu crois les gens, tant qu’on te donne pas une raison du contraire']},
 {k:'v',n:'Besoin de vérifier',l:['Tu laisses les zones d’ombre tranquilles','Tu vérifies quand ça compte vraiment','Tu préfères une preuve à une belle phrase']},
 {k:'j',n:'Jalousie',l:['Tu te compares peu, et ça repose','Ça pique de temps en temps, comme tout le monde','Dès que ta place bouge, tu le sens']},
 {k:'l',n:'Limites',l:['On peut aller loin avant que tu dises stop','Tu dis stop quand ça devient important','Tu dis clairement où ça s’arrête']},
 {k:'g',n:'Capacité à réparer',l:['Quand c’est cassé, tu préfères t’éloigner','Tu pardonnes, à ton rythme','Tu cherches le chemin du retour, même après un coup dur']}],
profils:{
brigade:{w:{v:1},n:'La brigade du cœur',v:'Tu veux bien faire confiance. Une fois l’enquête terminée.',b:'On te raconte pas n’importe quoi. Tu vois les détails qui clochent.',e:'La dernière fois que t’as vérifié, est-ce que la preuve t’a apporté du calme, ou est-ce qu’il en fallait une autre ?'},
code:{w:{c:.75,v:-.65},n:'Le cœur sans code',v:'Chez toi, on entre sans frapper. Même Bob.',b:'Avec toi, les gens osent dire la vérité. Tu leur en laisses la place.',e:'À quel moment un doute mérite que tu poses une question, au lieu de lui trouver une excuse ?'},
alarme:{w:{j:1},n:'L’alarme sensible',v:'Un cœur rouge à deux heures du matin, et t’es déjà debout.',b:'Quand tu tiens à quelqu’un, ça se voit, et ça se sent.',e:'Quand ça pique, tu as peur de perdre la personne, ou de perdre ta place ?'},
forteresse:{w:{l:.6,g:-.8},n:'La forteresse',v:'Très belle vue. Très peu de visiteurs.',b:'Tu sais te protéger, et tu laisses personne te marcher dessus.',e:'Qu’est-ce qu’il faudrait que quelqu’un fasse, concrètement, pour revenir ?'},
elastique:{w:{g:.85,l:-.5},n:'Le cœur élastique',v:'On te fait un coup bas, et tu demandes si la personne a mangé.',b:'Tu vois ce qu’il y a derrière une erreur. Grâce à toi, des histoires repartent.',e:'Est-ce que tu pardonnes parce que c’est réparé, ou pour que ça s’arrête ?'},
pontlevis:{w:{l:.7,g:.7},n:'Le pont-levis',v:'On peut revenir chez toi. Mais il faut sonner.',b:'Tu dis ce qui va pas, et tu laisses une chance de réparer. Les deux ensemble, c’est rare.',e:'Est-ce que l’autre sait exactement ce qu’il doit faire pour que le pont redescende ?'},
doute:{w:{c:-1},n:'Le doute raisonnable',v:'Tu crois personne sur parole. Même ton horoscope, tu demandes ses sources.',b:'Tu te fais rarement avoir, et tu te racontes pas d’histoires.',e:'Qui, dans ta vie, a déjà prouvé dix fois qu’on pouvait lui faire confiance ?'},
balance:{w:null,n:'La balance',v:'Tu pèses chaque situation. Il manque juste le ticket de caisse.',b:'Ta confiance dépend de la personne et des faits. C’est exactement ce qu’elle devrait faire.',e:'Dans quel domaine ta confiance est encore réglée sur une vieille histoire ?'}}
});
/* Le chapitre 2 du dossier */
DOSSIER.ep2={
titre:'Chapitre 2 : quand on te ment',
note:'On détecte un mensonge à peine mieux qu’à pile ou face : 54 % en moyenne, selon une grande synthèse de 2006. Donc la question, c’est moins « est-ce que tu devines ? » que « qu’est-ce que tu fais quand tu sais pas ? ».',
zones:{
 calme:['Tu crois','Tu fais confiance, et tu dors. Tu demandes pas de ticket de caisse à l’amour.'],
 alerte:['Tu crois, et tu vérifies','Tu donnes ta confiance, avec un petit contrôle qualité. Les deux peuvent très bien vivre ensemble, si l’autre est au courant.'],
 solo:['Tu gardes tes distances','T’attends pas grand-chose, alors tu demandes pas grand-chose. Ça protège. Et ça tient aussi les gens à la porte.'],
 deux:['Tu vérifies d’abord','La confiance vient après la preuve. T’as sûrement tes raisons. Mais une personne honnête peut finir par se sentir au commissariat.'],
 milieu:['Ça dépend de qui','Tu crois pas tout, tu doutes pas de tout. Tu t’ajustes à la personne et aux faits.']},
avec:{
 B:{n:3,t:[['Tu redonnes une chance','Déjà pris en flagrant délit de secret, et toi, t’as dit « je te crois ».'],['Tu tiens les comptes','L’info était utile. Mais t’as d’abord remarqué le retard.'],['Tu demandes un témoin','Un secret dans la journée, et sa parole a perdu de la valeur. Il en faut deux, maintenant.'],['Tu respectes Kelly','On t’a offert un secret sur quelqu’un, et t’as pas ouvert le paquet.']]},
 E:{n:9,t:[['Tu dis les deux','Tu comprends, et ça fait mal. T’as pas choisi entre les deux, et c’est très bien.'],['Tu sépares les dossiers','Pardonner, d’accord. Refaire confiance, c’est un autre rendez-vous.'],['Tu veux des actes','De belles excuses, c’est bien. Un fichier effacé, c’est mieux.'],['Tu fermes en douceur','T’as dit merci, et t’as pris de la distance. Accepter des excuses oblige à rien.']]},
 K:{n:11,t:[['Tu effaces l’ardoise','Elle t’a fait parler pour de l’argent, et t’as retenu la fin de l’histoire.'],['Tu rouvres un peu','Pas de secret tout de suite. On commence par la météo.'],['Tu veux que ce soit juste','T’as pensé à toi, et aux autres qu’elle avait fait parler.'],['Tu dis merci et au revoir','Elle a bien fini. Mais t’as pas oublié comment ça avait commencé.']]}},
/* La même confiance à quatre moments : [choix], puis un texte par niveau (fermée, prudente, ouverte) */
temps:[
 {n:'Avant de savoir',q:[0,1,2],t:['Avant même la moindre preuve, t’as fermé les volets.','T’as cherché à comprendre, sans accuser personne.','T’as partagé et demandé, avant d’imaginer.']},
 {n:'Face à quelqu’un qui a déjà menti',q:[3,5],t:['Une fois suffit. Sa parole ne vaut plus grand-chose sans preuve.','Tu écoutes, mais tu recoupes.','Tu juges ce qu’on te dit aujourd’hui, pas l’erreur d’hier.']},
 {n:'Après des excuses',q:[9,10,11],t:['Des excuses, c’est entendu. Mais ça rouvre pas la porte.','Tu acceptes, et tu attends de voir.','Quand on répare vraiment, tu laisses revenir.']},
 {n:'Avec quelqu’un qui n’a rien fait',q:[12],t:['La méfiance de la nuit a débordé. C’était juste une maman, et un gratin.','Ça t’a piqué, et tu l’as dit. C’est honnête.','La nuit a été longue, et t’as pas fait payer l’addition à la mauvaise personne.']}],
profils:{
brigade:{l:'Cette nuit, t’as zoomé, recoupé, demandé des preuves. Tu fais pas ça pour embêter le monde : pour toi, le doute est plus pénible que la vérité, même moche. Le piège, c’est qu’une preuve calme pendant une heure. Après, il en faut une autre.',
 b:['Une info manque, ou deux versions se contredisent.','Tu cherches. L’écran, l’heure, le détail qui cloche.','Un interrogatoire. Alors l’autre se justifie, même sans rien avoir fait.','Quelqu’un qui se justifie a l’air coupable. Et tu cherches encore.'],
 s:'Remplace une vérification par une question directe. Et décide avant de demander : « si on me répond ça, je m’arrête là ».',
 m:['Donner l’info avant qu’on te la demande. Même un détail.','Dire « tu me fais pas confiance ? » au lieu de répondre.','« Demande-moi. Je préfère ça. »'],
 h:['C’est dans sa nature. Même au resto, je suis sûre qu’on recompte l’addition.','Ou alors, tout le monde lui a menti toute la nuit. Et là, vérifier, c’est juste du bon sens.']},
code:{l:'On t’a caché des trucs toute la nuit, et t’as continué à laisser une chance aux gens. C’est pas de la naïveté : t’as fait le pari que les gens disent vrai. En général, c’est un bon pari. Il faut juste savoir quoi faire le jour où on le perd.',
 b:['Quelqu’un se comporte bizarrement.','Tu trouves une bonne raison. Souvent avant lui.','Quelqu’un de facile. Alors on remet les explications à plus tard.','Le problème grossit dans le noir. Et tu le découvres en dernier.'],
 s:'Garde ta confiance, et ajoute une question : « il y a un truc que je devrais savoir ? ». Ça enlève rien à la confiance.',
 m:['Dire la vérité vite, même petite. Ta confiance le mérite.','Profiter du fait que tu poses pas de questions.','« Merci. Je vais tout t’expliquer. »'],
 h:['Une personne qui fait confiance. En 2026. Je veux une photo.','Ou alors, il y avait déjà assez de détectives dans cette villa. Il fallait bien quelqu’un pour dormir.']},
alarme:{l:'Ce qui te touche, c’est moins le mensonge que l’idée de passer après quelqu’un. Une photo, un départ, un cœur rouge : à chaque fois, la même question revient. « Et moi, dans tout ça ? » Cette question est très normale. Elle mérite juste d’être posée à voix haute.',
 b:['Quelqu’un d’autre apparaît dans l’histoire. Même en photo.','Tu te compares. Tu calcules l’heure, la distance, le sourire.','Une remarque piquante, ou un silence. Pas la peur qu’il y a derrière.','L’autre se défend au lieu de te rassurer. Et l’alarme sonne plus fort.'],
 s:'Dis la phrase entière : « ça m’a piqué, et j’aimerais que tu me rassures ». Une remarque donne une dispute. Cette phrase donne un câlin.',
 m:['Te dire ta place, sans attendre que tu demandes.','Se moquer du petit pincement. Il disparaît pas, il se cache.','« C’est avec toi que je veux être. »'],
 h:['La jalousie, ça se soigne pas. Ça s’occupe.','Ou alors, on lui a mis son ex, une photo et un cœur rouge dans la même nuit. Moi, j’aurais mordu quelqu’un.']},
forteresse:{l:'Quand on dépasse une limite, tu le dis, et tu refermes. T’as parlé clairement à tout le monde cette nuit, ce qui est plus rare qu’on croit. Le revers, c’est que les gens qui regrettent vraiment restent dehors avec les autres.',
 b:['Quelqu’un dépasse la ligne.','Tu poses une limite, et tu t’éloignes.','Une porte fermée, sans savoir si elle rouvrira un jour.','L’autre abandonne. Et ça confirme que t’avais raison de fermer.'],
 s:'Quand tu fermes, dis si c’est pour toujours ou pour le moment. « J’ai besoin d’une semaine » n’est pas « c’est fini ».',
 m:['Reconnaître la faute, sans « oui, mais ».','Insister pour que tu pardonnes vite.','« Prends le temps qu’il te faut. Je suis là quand tu veux. »'],
 h:['Il y a une douve. Et un crocodile.','Ou alors, on a diffusé sa vie privée dans un dossier. Moi aussi, je mettrais un crocodile.']},
elastique:{l:'Même après un coup dur, tu cherches comment recoller. Kelly, ton ex, Bob : à chaque fois, t’as regardé la personne derrière l’erreur. C’est une vraie force. Mais un pardon trop rapide peut laisser l’autre croire qu’il y avait rien à réparer.',
 b:['On te fait du mal, puis on regrette.','Tu comprends. Tu excuses. Parfois avant la fin de la phrase.','Quelqu’un qui va bien. Donc l’affaire est classée.','La blessure reste, sans témoin. Et la fois d’après pèse double.'],
 s:'Avant « c’est pas grave », dis une phrase sur ce que ça t’a fait. Le pardon tient mieux quand l’autre sait ce qu’il répare.',
 m:['Demander « ça t’a fait quoi ? », et écouter vraiment.','Compter sur ton pardon pour recommencer.','« Je veux réparer. Dis-moi comment. »'],
 h:['Cette personne pardonnerait à un cambrioleur s’il avait froid.','Ou alors, elle a vu que Kelly avait pris un risque pour elle. C’est pas pareil que pardonner tout le temps.']},
pontlevis:{l:'T’as dit non, et t’as laissé une chance. Souvent dans la même phrase. Les recherches sur le pardon vont dans ce sens : on pardonne plus facilement quand il y a de vraies excuses, et quand c’était pas fait exprès. Toi, t’as attendu les deux.',
 b:['Quelqu’un te déçoit.','Tu dis ce qui va pas, et ce que t’attends.','Des conditions. Certains les trouvent justes, d’autres les trouvent froides.','Ceux qui font l’effort reviennent. Les autres disent que t’es difficile.'],
 s:'Dis tes conditions avec un peu de chaleur : « je tiens à toi, et j’ai besoin de ça ». Le contenu change pas. L’effet, si.',
 m:['Faire ce qui a été promis, dans les temps.','Promettre très fort, et oublier mardi.','« Voilà ce que je vais faire, et quand. »'],
 h:['Un règlement intérieur. Enfin quelqu’un qui me comprend.','Ou alors, cette nuit, les fautes étaient très claires. Dans la vraie vie, c’est souvent plus flou.']},
doute:{l:'Cette nuit, t’as rarement cru quelqu’un sur parole. Et sur le papier, t’as souvent eu raison. Mais garder ses distances évite surtout les mauvaises surprises. Les bonnes aussi.',
 b:['On te demande de croire une phrase.','Tu te recules d’un pas. Tu attends la suite.','Un regard froid. Alors on se dit que c’est perdu d’avance.','Personne fait plus d’effort. Et ça prouve qu’il fallait se méfier.'],
 s:'Choisis une petite chose sans risque, et fais confiance exprès. Un secret minuscule. Puis regarde ce qui se passe.',
 m:['Être régulier. Dire, faire, recommencer.','Demander « fais-moi confiance » avant de l’avoir gagnée.','« T’as pas besoin de me croire. Regarde. »'],
 h:['Moi, j’appelle ça de l’expérience.','Ou alors, c’est la fatigue. À deux heures du matin, je crois même plus mon oreiller.']},
balance:{l:'T’as cru certaines personnes, vérifié pour d’autres, pardonné ici, refermé là. Aucun réflexe ne prend toute la place. Soit tu lis bien les situations, soit cette nuit était trop bizarre pour te ranger quelque part. L’épisode 3 aidera.',
 b:['La situation change, et chacun a sa version.','Tu regardes au cas par cas.','Quelqu’un de juste, mais difficile à prévoir.','On te demande si tu fais confiance. Et tu réponds « à qui ? ».'],
 s:'Dis à l’autre ce qui fait monter ta confiance, et ce qui la fait descendre. Une chose de chaque.',
 m:['T’expliquer les faits, calmement.','Demander une réponse en bloc : « tu me crois, oui ou non ? ».','« Je te donne les infos, et tu te fais ton avis. »'],
 h:['J’arrive à rien en tirer. C’est très agaçant.','Ou alors, c’est juste quelqu’un de raisonnable. On en voit pas beaucoup, ici.']}},
/* Quand les deux chapitres se répondent : [test sur les scores 1 et 2, texte] */
croise:[
 [(a,b)=>a.r>=62&&b.v>=62,'Dans la journée, le silence t’inquiétait. La nuit, t’as cherché des preuves. C’est sans doute le même mécanisme : tu vérifies pour te calmer, pas pour accuser. L’autre a besoin de le savoir.'],
 [(a,b)=>a.r>=62&&b.c>=62,'T’as besoin qu’on te rassure, et tu crois quand même les gens. Ça veut dire que tes inquiétudes parlent surtout de ta place, pas de l’honnêteté de l’autre.'],
 [(a,b)=>a.r<=38&&b.v>=62,'Un silence te dérange pas. Une incohérence, si. Tu demandes pas de l’attention, tu demandes de la clarté.'],
 [(a,b)=>a.r>=62&&b.j>=62,'Le message en « vu » et le cœur rouge t’ont fait le même effet. Deux épisodes, deux décors, une seule question : « est-ce que je compte ? ».'],
 [(a,b)=>a.r<=38&&b.j<=38,'Deux épisodes, et on a pas réussi à déclencher ta jalousie. Charline est très contrariée.'],
 [(a,b)=>a.d>=62&&b.g<=38,'Quand ça devient lourd, tu prends l’air. Quand ça casse, tu t’éloignes. Le premier est un besoin. Le deuxième mérite qu’on le dise à l’autre.'],
 [(a,b)=>a.d>=62&&b.g>=62,'Tu prends l’air, et tu reviens réparer. Ton besoin de distance, c’est une pause, pas une sortie. Dis-le : de l’extérieur, ça se voit pas.'],
 [(a,b)=>a.f<=38&&b.v>=62,'Dans l’épisode 1, t’as gardé des choses pour toi. Dans l’épisode 2, t’as demandé des preuves aux autres. Charline a encadré cette phrase dans la régie.'],
 [(a,b)=>a.f>=62&&b.c<=38,'Tu dis tout, et tu crois peu. Tu joues cartes sur table avec des gens dont tu regardes les manches.'],
 [(a,b)=>a.f>=62&&b.c>=62,'Tu dis la vérité, et tu crois qu’on te la dit. C’est cohérent, et c’est assez beau. Garde juste une question de côté pour les jours bizarres.'],
 [(a,b)=>a.e>=62&&b.g>=62,'T’écoutes, et tu répares. Les deux vont ensemble : on pardonne mieux quand on a compris. Pense à te faire comprendre aussi.'],
 [(a,b)=>a.p<=38&&b.l>=62,'Dans la journée, t’évitais les conversations qui coincent. La nuit, quand ça t’a touché vraiment, t’as posé des limites nettes. Tu parles quand ça compte. Le reste, l’autre le devine mal.'],
 [(a,b)=>a.p>=62&&b.l>=62,'Tu parles quand ça coince, et tu dis stop quand ça dépasse. Avec toi, on a jamais besoin de sous-titres.']]
};
