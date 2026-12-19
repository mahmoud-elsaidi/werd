/* ============================================================
   وِرد | بيانات أذكار الصباح والمساء
   النصوص والتخريج من كتاب «حصن المسلم من أذكار الكتاب والسنة»
   للشيخ سعيد بن علي بن وهف القحطاني.
   المصدر الذي فُحصت منه النصوص: حصن المسلم (hisnmuslim.com) API
   https://www.hisnmuslim.com/api/ar/27.json  — والصفحة:
   https://hisnmuslim.com/i/ar/27
   والتخريج والحواشي من نسخة المكتبة الشاملة:
   https://shamela.ws/book/31307/53
   نصوص الأذكار منقولة كما وردت، وأعداد المرات كما في المصدر.
   ============================================================ */

const ADHKAR_ITEMS = [
  {"id": 75, "text": "أَعُوذُ بِاللَّهِ مِنَ الشَّيطَانِ الرَّجِيمِ ﴿اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاء وَسِعَ كُرْسِيُّهُ السَّمَوَاتِ وَالْأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.", "count": 1, "source": "أخرجه الحاكم ١/٥٦٢، وصححه الألباني في صحيح الترغيب والترهيب ١/٢٧٣", "virtue": "من قالها حين يصبح أُجير من الجن حتى يمسي، ومن قالها حين يمسي أُجير منهم حتى يصبح.", "periods": ["morning", "evening"]},
  {"id": 76, "title": "سورة الإخلاص", "text": "بسم الله الرحمن الرحيم ﴿قُلْ هُوَ اللَّهُ أَحَدٌ* اللَّهُ الصَّمَدُ* لَمْ يَلِدْ وَلَمْ يُولَدْ* وَلَمْ يَكُن لَّهُ كُفُواً أَحَدٌ﴾.", "count": 3, "source": "أخرجه أبو داود ٤/٣٢٢ برقم ٥٠٨٢، والترمذي ٥/٥٦٧ برقم ٣٥٧٥", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 99, "title": "سورة الفلق", "text": "بسم الله الرحمن الرحيم ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ* مِن شَرِّ مَا خَلَقَ* وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ* وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ* وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾.", "count": 3, "source": "أخرجه أبو داود ٤/٣٢٢ برقم ٥٠٨٢، والترمذي ٥/٥٦٧ برقم ٣٥٧٥", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 100, "title": "سورة الناس", "text": "بسم الله الرحمن الرحيم ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ* مَلِكِ النَّاسِ* إِلَهِ النَّاسِ* مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ* الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ* مِنَ الْجِنَّةِ وَ النَّاسِ﴾ (ثلاثَ مرَّاتٍ).", "count": 3, "source": "أخرجه أبو داود ٤/٣٢٢ برقم ٥٠٨٢، والترمذي ٥/٥٦٧ برقم ٣٥٧٥", "virtue": "من قالها ثلاث مرات حين يصبح وحين يمسي كفته من كل شيء.", "periods": ["morning", "evening"]},
  {"id": 77, "text": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيرَ مَا بَعْدَهُ ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ. [ وإذا أمسى قال: أمسينا وأمسى الملك للَّه] [وإذا أمسى قال: رب أسألك خير ما في هذه الليلة، وخير ما بعدها، وأعوذ بك من شر ما في هذه الليلة، وشر ما بعدها.]", "count": 1, "source": "أخرجه مسلم ٤/٢٠٨٨ برقم ٢٧٢٣", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 78, "text": "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا ، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ. [وإذا أمسى قال: اللَّهم بك أمسينا، وبك أصبحنا، وبك نحيا، وبك نموت، وإليك المصير.]", "count": 1, "source": "أخرجه الترمذي ٥/٤٦٦ برقم ٣٣٩١، وانظر صحيح الترمذي ٣/١٤٢", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 79, "text": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنوبَ إِلاَّ أَنْتَ.", "count": 1, "source": "أخرجه البخاري ٧/١٥٠ برقم ٦٣٠٦", "virtue": "من قالها موقناً بها حين يمسي فمات من ليلته دخل الجنة، وكذلك إذا أصبح.", "periods": ["morning", "evening"]},
  {"id": 80, "text": "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتِكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ (أربعَ مَرَّاتٍ). [ وإذا أمسى قال: اللَّهم إني أمسيت...]", "count": 4, "source": "أخرجه أبو داود ٤/٣١٧ برقم ٥٠٧١، والأدب المفرد ١٢٠١، وعمل اليوم والليلة ٩", "virtue": "من قالها حين يصبح أو يمسي أربع مرات أعتقه اللَّه من النار.", "periods": ["morning", "evening"]},
  {"id": 81, "text": "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ. [وإذا أمسى قال: اللَّهم ما أمسى بي...]", "count": 1, "source": "أخرجه أبو داود ٤/٣١٨ برقم ٥٠٧٥، والنسائي في عمل اليوم والليلة ٧، وابن حبان ٢٣٦١", "virtue": "من قالها حين يصبح فقد أدَّى شكر يومه، ومن قالها حين يمسي فقد أدَّى شكر ليلته.", "periods": ["morning", "evening"]},
  {"id": 82, "text": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ القَبْرِ، لاَ إِلَهَ إِلاَّ أَنْتَ (ثلاثَ مرَّاتٍ).", "count": 3, "source": "أخرجه أبو داود ٤/٣٢٤ برقم ٥٠٩٢، وأحمد ٥/٤٢، وعمل اليوم والليلة ٢٢", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 83, "text": "حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيهِ تَوَكَّلتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ (سَبْعَ مَرّاتٍ).", "count": 7, "source": "أخرجه ابن السني ٧١ مرفوعاً، وأبو داود موقوفاً ٤/٣٢١ برقم ٥٠٨١", "virtue": "من قالها حين يصبح وحين يمسي سبع مرات كفاه اللَّه ما أهمّه من أمر الدنيا والآخرة.", "periods": ["morning", "evening"]},
  {"id": 84, "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ: فِي دِينِي وَدُنْيَايَ وَأَهْلِي، وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَينِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.", "count": 1, "source": "أخرجه أبو داود برقم ٥٠٧٤، وابن ماجه برقم ٣٨٧١", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 85, "text": "اللَّهُمَّ عَالِمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطانِ وَشَرَكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.", "count": 1, "source": "أخرجه الترمذي برقم ٣٣٩٢، وأبو داود برقم ٥٠٦٧", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 86, "text": "بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلاَ فِي السّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ (ثلاثَ مرَّاتٍ).", "count": 3, "source": "أخرجه أبو داود ٤/٣٢٣ برقم ٥٠٨٨، والترمذي ٥/٤٦٥ برقم ٣٣٨٨، وابن ماجه ٣٨٦٩", "virtue": "من قالها ثلاثاً إذا أصبح وثلاثاً إذا أمسى لم يضره شيء.", "periods": ["morning", "evening"]},
  {"id": 87, "text": "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ صلى الله عليه وسلم نَبِيّاً (ثلاثَ مرَّاتٍ).", "count": 3, "source": "أخرجه أحمد ٤/٣٣٧، وأبو داود ٤/٣١٨ برقم ١٥٣١، والترمذي ٥/٤٦٥ برقم ٣٣٨٩", "virtue": "من قالها ثلاثاً حين يصبح وثلاثاً حين يمسي كان حقاً على اللَّه أن يرضيه يوم القيامة.", "periods": ["morning", "evening"]},
  {"id": 88, "text": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغيثُ أَصْلِحْ لِي شَأْنِيَ كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", "count": 1, "source": "أخرجه الحاكم ١/٥٤٥ وصححه ووافقه الذهبي، وانظر صحيح الترغيب ١/٢٧٣", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 89, "text": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُـمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ:فَتْحَهُ، وَنَصْرَهُ، وَنورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ. [وإذا أمسى قال: أمسينا وأمسى الملك للَّه ربّ العالمين اللَّهم إني أسألك خير هذه الليلة: فتحها، ونصرها، ونورها، وبركتها، وهداها، وأعوذ بك من شر ما فيها، وشر ما بعدها.]", "count": 1, "source": "أخرجه أبو داود ٤/٣٢٢ برقم ٥٠٨٤، وحسّن إسناده الأرناؤوط في زاد المعاد ٢/٣٧٣", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 90, "text": "أَصْبَحْنا عَلَى فِطْرَةِ الْإِسْلاَمِ، وَعَلَى كَلِمَةِ الْإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صلى الله عليه وسلم، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشرِكِينَ. [وإذا أمسى قال: أمسينا على فطرة الإسلام...]", "count": 1, "source": "أخرجه أحمد ٣/٤٠٦، وابن السني ٣٤، وانظر صحيح الجامع ٤/٢٠٩", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 91, "text": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ (مائة مرَّةٍ).", "count": 100, "source": "أخرجه مسلم ٤/٢٠٧١ برقم ٢٦٩٢", "virtue": "من قالها مائة مرة حين يصبح وحين يمسي لم يأت أحد يوم القيامة بأفضل مما جاء به إلا أحد قال مثل ما قال أو زاد عليه.", "periods": ["morning", "evening"]},
  {"id": 92, "text": "لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ (عشرَ مرَّات) ، أَوْ (مرَّةً واحدةً عندَ الكَسَلِ).", "count": 10, "source": "أخرجه النسائي في عمل اليوم والليلة ٢٤، وانظر صحيح الترغيب ١/٢٧٢", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 93, "text": "لاَ إِلَهَ إِلاَّ اللَّهُ، وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ (مائةَ مرَّةٍ إذا أصبحَ).", "count": 100, "source": "أخرجه البخاري ٤/٩٥ برقم ٣٢٩٣، ومسلم ٤/٢٠٧١ برقم ٢٦٩١", "virtue": "من قالها مائة مرة في يوم كانت له عدل عشر رقاب، وكُتب له مائة حسنة، ومُحيت عنه مائة سيئة، وكانت له حرزاً من الشيطان يومه ذلك حتى يمسي.", "periods": ["morning"]},
  {"id": 94, "text": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ (ثلاثَ مرَّاتٍ إذا أصبحَ).", "count": 3, "source": "أخرجه مسلم ٤/٢٠٩٠ برقم ٢٧٢٦", "virtue": "", "periods": ["morning"]},
  {"id": 95, "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً (إذا أصبحَ).", "count": 1, "source": "أخرجه ابن السني ٥٤، وابن ماجه ٩٢٥، وحسّن إسناده الأرناؤوط في زاد المعاد ٢/٣٧٥", "virtue": "", "periods": ["morning"]},
  {"id": 96, "text": "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ (مِائَةَ مَرَّةٍ فِي الْيَوْمِ).", "count": 100, "source": "أخرجه البخاري مع الفتح ١١/١٠١ برقم ٦٣٠٧، ومسلم ٤/٢٠٧٥ برقم ٢٧٠٢", "virtue": "", "periods": ["morning", "evening"]},
  {"id": 97, "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ (ثلاثَ مرَّاتٍ إذا أمسى).", "count": 3, "source": "أخرجه أحمد ٢/٢٩٠، والنسائي في عمل اليوم والليلة ٥٩٠، وانظر صحيح الترمذي ٣/١٨٧", "virtue": "من قالها حين يمسي ثلاث مرات لم تضرّه حُمَة تلك الليلة.", "periods": ["evening"]},
  {"id": 98, "text": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبَيِّنَا مُحَمَّدٍ (عشرَ مرَّاتٍ).", "count": 10, "source": "أخرجه الطبراني بإسنادين أحدهما جيد، انظر مجمع الزوائد ١٠/١٢٠", "virtue": "من صلّى عليَّ حين يصبح عشراً، وحين يمسي عشراً، أدركته شفاعتي يوم القيامة.", "periods": ["morning", "evening"]}
];

const adhkar = {
  morning: ADHKAR_ITEMS.filter(function (z) { return z.periods.indexOf("morning") !== -1; }),
  evening: ADHKAR_ITEMS.filter(function (z) { return z.periods.indexOf("evening") !== -1; })
};

const TOTALS = {
  morning: adhkar.morning.reduce(function (s, z) { return s + z.count; }, 0),
  evening: adhkar.evening.reduce(function (s, z) { return s + z.count; }, 0)
};

function updateTodayLabel() {
  document.getElementById("todayLabel").textContent = new Date().toLocaleDateString("ar-EG", { weekday:"long", year:"numeric", month:"long", day:"numeric" });
}

/* ---- مفتاح اليوم بالتوقيت المحلي: يتغير مع منتصف الليل المحلي، ويطابق التاريخ المعروض ---- */
const COUNTS_KEY = "werd-counts";

function localDateKey(date) {
  const d = date || new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}

/* ---- ترحيل عدادات النسخة القديمة (٣ أذكار) إلى معرّفاتها في المجموعة الكاملة ---- */
const LEGACY_IDS = { "0": 77, "1": 78, "2": 91 };

function migrateCounts(saved) {
  if (!saved || typeof saved !== "object") return saved;
  ["morning", "evening"].forEach(function (p) {
    Object.keys(LEGACY_IDS).forEach(function (oldIndex) {
      const oldKey = p + "-" + oldIndex;
      const newKey = p + "-" + LEGACY_IDS[oldIndex];
      if (saved[oldKey] !== undefined && saved[newKey] === undefined) {
        const item = ADHKAR_ITEMS.filter(function (z) { return z.id === LEGACY_IDS[oldIndex]; })[0];
        saved[newKey] = Math.min(Number(saved[oldKey]) || 0, item ? item.count : 0);
        delete saved[oldKey];
      }
    });
  });
  return saved;
}

/* ---- حفظ عداد كل ذكر ليومه ووقته ---- */
function loadCounts() {
  try {
    const saved = JSON.parse(localStorage.getItem(COUNTS_KEY) || "null");
    if (!saved || saved.date !== dateKey || !saved.counts || typeof saved.counts !== "object") return {};
    return migrateCounts(saved.counts);
  } catch (err) {
    return {};
  }
}

function saveCounts() {
  try {
    localStorage.setItem(COUNTS_KEY, JSON.stringify({ date: dateKey, counts: counts }));
  } catch (err) {}
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("werd-progress-" + dateKey) || "null");
    return { morning: !!(saved && saved.morning), evening: !!(saved && saved.evening) };
  } catch (err) {
    return { morning: false, evening: false };
  }
}

/* ---- رسائل داخل الصفحة بدل alert ---- */
let toastTimer = 0;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3600);
}

/* ---- مساعدات تخزين صغيرة ---- */
function readJSON(key, fallback) {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    return raw && typeof raw === "object" ? raw : fallback;
  } catch (err) { return fallback; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) {}
}

/* ---- جلسة القراءة: تبدأ من أول لمسة في الورد، وتُقطع بعد ٣٠ دقيقة سكون ---- */
const SESSION_KEY = "werd-session-";
const RESUME_KEY = "werd-resume-";
const RESUME_OFF_KEY = "werd-resume-off-";
const SESSION_GAP_MS = 30 * 60 * 1000;

let sessions = {};
let resume = {};
let resumeOff = {};

function loadDayState() {
  sessions = readJSON(SESSION_KEY + dateKey, {});
  resume = readJSON(RESUME_KEY + dateKey, {});
  resumeOff = readJSON(RESUME_OFF_KEY + dateKey, {});
}

function touchSession(p) {
  const now = Date.now();
  const s = sessions[p] || {};
  if (!s.start || !s.last || now - s.last > SESSION_GAP_MS) s.start = now;
  s.last = now;
  sessions[p] = s;
  writeJSON(SESSION_KEY + dateKey, sessions);
}

let dateKey = localDateKey();
let period = "morning";
let counts = loadCounts();
let tasbeeh = Number(localStorage.getItem("werd-tasbeeh") || 0);
let phrase = "سبحان الله";
let progress = loadProgress();
const cardRefs = new Map();
loadDayState();

/* ---- إذا تغيّر اليوم والصفحة مفتوحة، يبدأ ورد جديد ---- */
function checkRollover() {
  const today = localDateKey();
  if (today === dateKey) return false;
  dateKey = today;
  counts = {};
  saveCounts();
  loadDayState();
  progress = loadProgress();
  saveProgress();
  updateTodayLabel();
  renderAzkar();
  return true;
}

function scheduleMidnightCheck() {
  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1, 0);
  const wait = Math.max(1000, nextMidnight.getTime() - now.getTime());
  setTimeout(function () { checkRollover(); scheduleMidnightCheck(); }, wait);
}

function saveProgress() {
  localStorage.setItem("werd-progress-" + dateKey, JSON.stringify(progress));
  document.getElementById("morningStatus").textContent = progress.morning ? "مكتمل ✓" : "لم يكتمل بعد";
  document.getElementById("eveningStatus").textContent = progress.evening ? "مكتمل ✓" : "لم يكتمل بعد";
}

/* ---- نص الذكر: ما بين [ ] ملاحظة من أصل الكتاب (صيغة المساء مثلًا) تُعرض بخط أصغر ---- */
function appendZikrText(target, raw) {
  const parts = String(raw).split(/(\[[^\]]*\])/g);
  parts.forEach(function (part) {
    if (!part) return;
    if (part.charAt(0) === "[") {
      const note = document.createElement("span");
      note.className = "zikr-note";
      note.textContent = part;
      target.append(note);
    } else {
      target.append(document.createTextNode(part));
    }
  });
}

function countFor(zikr) {
  return Math.min(counts[period + "-" + zikr.id] || 0, zikr.count);
}

function buildCard(zikr, index) {
  const card = document.createElement("article");
  card.className = "zikr-card";
  card.id = "zikr-" + period + "-" + zikr.id;

  const top = document.createElement("div");
  top.className = "zikr-top";
  const number = document.createElement("span");
  number.className = "zikr-number";
  number.textContent = "الذكر " + (index + 1);
  const repeat = document.createElement("span");
  repeat.className = "repeat";
  repeat.textContent = zikr.count === 1 ? "مرة واحدة" : "عدد المرات: " + zikr.count;
  top.append(number, repeat);

  let titleEl = null;
  if (zikr.title) {
    titleEl = document.createElement("p");
    titleEl.className = "zikr-title";
    titleEl.textContent = zikr.title;
  }

  const text = document.createElement("p");
  text.className = "zikr-text";
  appendZikrText(text, zikr.text);

  /* لوحة العدّ: المتبقي هو الرقم الكبير، واللوحة كلها مقصد للّمس */
  const counter = document.createElement("div");
  counter.className = "zikr-counter";

  const tap = document.createElement("button");
  tap.type = "button";
  tap.className = "counter-tap";
  const remaining = document.createElement("span");
  remaining.className = "counter-remaining";
  const totalLabel = document.createElement("span");
  totalLabel.className = "counter-total";
  totalLabel.textContent = "إجمالي التكرارات " + zikr.count;
  const fill = document.createElement("span");
  fill.className = "counter-fill";
  fill.append(document.createElement("i"));
  tap.append(remaining, totalLabel, fill);

  const resetMini = document.createElement("button");
  resetMini.type = "button";
  resetMini.className = "counter-reset-mini";
  resetMini.textContent = "إعادة";
  resetMini.setAttribute("aria-label", "إعادة عدّاد هذا الذكر");

  const donePanel = document.createElement("div");
  donePanel.className = "counter-done";
  const doneNumber = document.createElement("span");
  doneNumber.className = "counter-remaining done-number";
  doneNumber.textContent = "000";
  const doneRow = document.createElement("span");
  doneRow.className = "done-row";
  const badge = document.createElement("span");
  badge.className = "done-badge";
  badge.setAttribute("aria-hidden", "true");
  badge.textContent = "✓";
  const doneText = document.createElement("span");
  doneText.className = "done-text";
  doneText.textContent = "مكتمل";
  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "counter-reset";
  resetBtn.textContent = "إعادة";
  doneRow.append(badge, doneText, resetBtn);
  donePanel.append(doneNumber, doneRow);

  counter.append(tap, resetMini, donePanel);

  function addOne() {
    if (checkRollover()) return;
    const key = period + "-" + zikr.id;
    const current = counts[key] || 0;
    if (current >= zikr.count) return;
    counts[key] = current + 1;
    saveCounts();
    touchSession(period);
    if (navigator.vibrate) { try { navigator.vibrate(8); } catch (err) {} }
    refreshCard(card, zikr);
    pulse(tap);
    noteResume(zikr);
    updateCompletion();
  }

  function resetCount(event) {
    if (event) event.stopPropagation();
    if (checkRollover()) return;
    delete counts[period + "-" + zikr.id];
    saveCounts();
    refreshCard(card, zikr);
    noteResume(zikr);
    updateCompletion();
  }

  tap.addEventListener("click", addOne);
  resetMini.addEventListener("click", resetCount);
  resetBtn.addEventListener("click", resetCount);

  const source = document.createElement("p");
  source.className = "zikr-source";
  source.textContent = "المصدر: " + zikr.source;

  if (titleEl) card.append(top, titleEl, text, counter, source);
  else card.append(top, text, counter, source);

  if (zikr.virtue) {
    const virtue = document.createElement("p");
    virtue.className = "zikr-virtue";
    virtue.textContent = "فضله: " + zikr.virtue;
    card.append(virtue);
  }

  refreshCard(card, zikr);
  return card;
}

/* ---- نبضة قصيرة عند كل لمسة ---- */
function pulse(el) {
  el.classList.remove("is-tap");
  void el.offsetWidth;
  el.classList.add("is-tap");
  clearTimeout(el._tapTimer);
  el._tapTimer = setTimeout(function () { el.classList.remove("is-tap"); }, 240);
}

function refreshCard(card, zikr) {
  const current = countFor(zikr);
  const done = current >= zikr.count;
  const left = Math.max(0, zikr.count - current);
  const tap = card.querySelector(".counter-tap");
  const remaining = card.querySelector(".counter-remaining");
  const bar = card.querySelector(".counter-fill i");
  const resetMini = card.querySelector(".counter-reset-mini");
  const donePanel = card.querySelector(".counter-done");

  if (remaining) remaining.textContent = String(left).padStart(3, "0");
  if (bar) bar.style.width = (zikr.count ? Math.round(current / zikr.count * 100) : 0) + "%";
  if (tap) {
    tap.hidden = done;
    tap.setAttribute("aria-label", done
      ? "اكتمل هذا الذكر"
      : "عدّ التكرار، المتبقي " + left + " من " + zikr.count);
  }
  if (resetMini) resetMini.hidden = done || current === 0;
  if (donePanel) donePanel.hidden = !done;
  card.classList.toggle("is-done", done);
}

/* ---- تذكّر آخر ذكر ناقص في كل ورد، ليبدأ من عنده ---- */
function noteResume(zikr) {
  const items = adhkar[period];
  let target = null;
  if (countFor(zikr) < zikr.count) {
    target = zikr.id;
  } else {
    const from = items.indexOf(zikr);
    for (let i = from + 1; i < items.length; i++) {
      if (countFor(items[i]) < items[i].count) { target = items[i].id; break; }
    }
  }
  if (target) resume[period] = target;
  else delete resume[period];
  writeJSON(RESUME_KEY + dateKey, resume);
  updateResumeBar();
}

function updateResumeBar() {
  const bar = document.getElementById("resumeBar");
  if (!bar) return;
  const items = adhkar[period];
  const id = resume[period];
  const index = id === undefined ? -1 : items.findIndex(function (z) { return z.id === id; });
  const zikr = index > 0 ? items[index] : null;
  if (!zikr || resumeOff[period] || countFor(zikr) >= zikr.count) {
    bar.hidden = true;
    return;
  }
  document.getElementById("resumeText").textContent = "كنت واقف عند الذكر " + (index + 1) + " من " + items.length;
  bar.hidden = false;
}

/* ---- ملخص آخر الورد ---- */
function formatDuration(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const pad = function (n) { return String(n).padStart(2, "0"); };
  return hours ? hours + ":" + pad(minutes) + ":" + pad(seconds) : minutes + ":" + pad(seconds);
}

function sessionEnd(s) {
  if (!s || !s.start) return 0;
  return Date.now() - s.last > SESSION_GAP_MS ? s.last : Date.now();
}

function updateSummaryDuration() {
  const el = document.getElementById("summaryDuration");
  if (!el) return;
  const s = sessions[period];
  el.textContent = s && s.start ? formatDuration(sessionEnd(s) - s.start) : "0:00";
}

function updateSummary() {
  const items = adhkar[period];
  let done = 0;
  items.forEach(function (z) { if (countFor(z) >= z.count) done++; });
  const confirmed = !!progress[period];
  const title = document.getElementById("summaryTitle");
  const doneEl = document.getElementById("summaryDone");
  const btn = document.getElementById("summaryConfirm");
  const note = document.getElementById("summaryNote");
  const block = document.getElementById("wardSummary");
  if (title) title.textContent = "ملخص أذكار " + (period === "morning" ? "الصباح" : "المساء");
  if (doneEl) doneEl.textContent = done + " من " + items.length;
  updateSummaryDuration();
  if (btn) {
    btn.disabled = confirmed;
    btn.textContent = confirmed ? "تم تأكيد ورد اليوم ✓" : "تأكيد القراءة";
  }
  if (note) {
    note.textContent = confirmed
      ? "تقبّل الله منك 🌿"
      : (done === items.length ? "أتممت الورد — أكّده ليُسجَّل لليوم." : "فاضل " + (items.length - done) + " ذكر على الإتمام.");
  }
  if (block) block.classList.toggle("is-confirmed", confirmed);
}

function confirmWard() {
  const items = adhkar[period];
  const allDone = items.every(function (z) { return countFor(z) >= z.count; });
  if (!allDone) {
    showToast("لسه فيه أذكار لم تكتمل. خذ وقتك وأكملها براحتك.");
    return;
  }
  if (progress[period]) return;
  progress[period] = true;
  saveProgress();
  updateSummary();
  showToast("تقبّل الله منك 🌿");
}

function renderAzkar() {
  const list = document.getElementById("azkarList");
  const items = adhkar[period];
  const frag = document.createDocumentFragment();
  cardRefs.clear();
  items.forEach(function (zikr, i) {
    const card = buildCard(zikr, i);
    cardRefs.set(zikr.id, card);
    frag.append(card);
  });
  list.replaceChildren(frag);
  updateCompletion();
  updateResumeBar();
}

function updateCompletion() {
  const items = adhkar[period];
  const total = TOTALS[period];
  let done = 0;
  items.forEach(function (z) { done += countFor(z); });
  const percent = total ? Math.round(done / total * 100) : 0;
  document.getElementById("progressPercent").textContent = percent + "%";
  document.getElementById("progressRing").style.background = "conic-gradient(var(--gold) " + (percent * 3.6) + "deg, #e8e5d9 0deg)";
  document.getElementById("completionText").textContent = percent === 100
    ? "أحسنت، أتممت أذكار " + (period === "morning" ? "الصباح" : "المساء") + "."
    : "أنجزت " + percent + "% من أذكار " + (period === "morning" ? "الصباح" : "المساء") + " (" + done + " من " + total + ").";
  updateSummary();
}

document.querySelectorAll(".tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    checkRollover();
    period = tab.dataset.period;
    document.querySelectorAll(".tab").forEach(function (t) { t.classList.toggle("active", t === tab); });
    renderAzkar();
  });
});

document.getElementById("completeBtn").addEventListener("click", confirmWard);
document.getElementById("summaryConfirm").addEventListener("click", confirmWard);

document.getElementById("resumeGo").addEventListener("click", function () {
  const card = cardRefs.get(resume[period]);
  if (!card) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  card.classList.add("is-flash");
  setTimeout(function () { card.classList.remove("is-flash"); }, 1400);
});
document.getElementById("resumeClose").addEventListener("click", function () {
  resumeOff[period] = true;
  writeJSON(RESUME_OFF_KEY + dateKey, resumeOff);
  updateResumeBar();
});
setInterval(updateSummaryDuration, 1000);

document.getElementById("tasbeehButton").addEventListener("click", function () {
  tasbeeh++;
  document.getElementById("tasbeehCount").textContent = tasbeeh;
  localStorage.setItem("werd-tasbeeh", tasbeeh);
});
document.getElementById("resetTasbeeh").addEventListener("click", function () {
  tasbeeh = 0;
  document.getElementById("tasbeehCount").textContent = tasbeeh;
  localStorage.setItem("werd-tasbeeh", tasbeeh);
});
document.querySelectorAll(".phrase-chip").forEach(function (chip) {
  chip.addEventListener("click", function () {
    phrase = chip.dataset.phrase;
    document.getElementById("tasbeehPhrase").textContent = phrase;
    document.querySelectorAll(".phrase-chip").forEach(function (c) { c.classList.toggle("selected", c === chip); });
  });
});
document.getElementById("themeToggle").addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  document.getElementById("themeToggle").textContent = isDark ? "☀" : "☾";
  localStorage.setItem("werd-theme", isDark ? "dark" : "light");
});
if (localStorage.getItem("werd-theme") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeToggle").textContent = "☀";
}

document.getElementById("tasbeehCount").textContent = tasbeeh;
updateTodayLabel();
saveProgress();
renderAzkar();
saveCounts();
scheduleMidnightCheck();
document.addEventListener("visibilitychange", function () { if (!document.hidden) checkRollover(); });
window.addEventListener("focus", function () { checkRollover(); });
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  });
}
