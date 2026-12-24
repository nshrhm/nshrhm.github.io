window.ACDSA_BILINGUAL_DATA = {
  "1": [
    {
      "en": "Hello. I am Naruki Shirahama from Shimonoseki City University. This talk asks why correct affect recognition may still leave an intervention decision unresolved.",
      "ja": "こんにちは。下関市立大学の白濱成希です。感情を正しく認識できても、どう介入すべきかが決まらないのはなぜでしょうか。"
    }
  ],
  "2": [
    {
      "en": "Imagine an agent that correctly recognizes sadness. It must still decide whether to offer comfort or leave the person alone.",
      "ja": "悲しみを正しく認識したエージェントを考えましょう。慰めるか、そっとしておくかを、ここから決める必要があります。"
    },
    {
      "en": "These are two mutually exclusive interventions in our model. We do not assume that either is typical of sadness.",
      "ja": "このモデルでは、二つの介入を同時には選べません。悲しいときにどちらを望むのが一般的かは仮定しません。"
    },
    {
      "en": "Our question is conditional: if affect does not determine the desired intervention, what information is still missing?",
      "ja": "感情だけでは本人が望む介入が決まらないとすれば、どんな情報がまだ足りないのでしょうか。"
    },
    {
      "en": "The example motivates the model. It is not an observation about how people actually respond.",
      "ja": "この例はモデルを考えるきっかけです。実際の人の反応を観察した結果ではありません。"
    }
  ],
  "3": [
    {
      "en": "Value-of-information theory already compares the benefit of information with its cost.",
      "ja": "情報を得る利点とその費用を比べる考え方は、情報価値の理論ですでに確立されています。"
    },
    {
      "en": "Our contribution is to make the affect-to-intervention information gap explicit under a small, transparent set of assumptions.",
      "ja": "本研究の貢献は、感情の認識から介入の選択に至るまでに何の情報が足りないかを、少数の明確な仮定のもとで示したことです。"
    },
    {
      "en": "We first derive the primary decision boundary, then consider two separate extensions.",
      "ja": "まず基本モデルの意思決定の境界を導き、次に二つの拡張を個別に検討します。"
    },
    {
      "en": "This is not a new optimization algorithm or an empirical validation of affective agents.",
      "ja": "新しい最適化アルゴリズムの提案や、感情を扱うエージェントの実証的な検証は行っていません。"
    },
    {
      "en": "Now, let me introduce our model.",
      "ja": "それでは、今回のモデルを紹介します。"
    }
  ],
  "4": [
    {
      "en": "This diagram separates what the agent knows from what the person currently wants.",
      "ja": "この図では、エージェントが知っていることと、本人が今望んでいることを分けて示しています。"
    },
    {
      "en": "The agent recognizes sadness perfectly. It also knows the probability distribution of desired interventions.",
      "ja": "エージェントは悲しみを完全に認識し、本人が望む介入の確率分布も知っています。"
    },
    {
      "en": "But it does not observe this person's current desire. In this model, no additional signal about that desire is available before direct action.",
      "ja": "ただし、本人の今の希望は観測できません。このモデルでは、直接行動する前にその希望を知る追加の手がかりは得られません。"
    },
    {
      "en": "Follow the left branch. ACT selects an intervention using only the information already available.",
      "ja": "左の経路を見てください。ACT では、すでに得ている情報だけで介入を選びます。"
    },
    {
      "en": "Follow the right branch. ASK obtains a response and then performs the intervention indicated by that response.",
      "ja": "右の経路を見てください。ASK では、本人に尋ねて回答を得てから、その回答に沿って介入します。"
    },
    {
      "en": "The desired intervention stays fixed during either path. In the primary model, clarification reveals it perfectly.",
      "ja": "どちらの経路でも、本人が望む介入は途中で変わりません。基本モデルでは、尋ねればその希望が完全にわかります。"
    },
    {
      "en": "At the bottom, we compare the terminal action with the desired intervention to evaluate loss. This comparison does not give ACT an extra observation.",
      "ja": "図の下で、最終行動と本人が望む介入を比べて損失を評価します。ACT がこの比較から追加情報を得ることはありません。"
    }
  ],
  "5": [
    {
      "en": "Let p be the probability that comfort is desired. We restrict p to one half through one, so comfort is a modal intervention.",
      "ja": "慰めてほしい確率を p とします。p の範囲を 0.5 から 1 に限るので、慰めることは最も望まれやすい介入の一つです。"
    },
    {
      "en": "A mismatch costs C w in either direction. Asking costs C q and reveals the fixed desire perfectly.",
      "ja": "どちらの方向の不一致にも費用 C_w がかかります。尋ねる費用は C_q で、変化しない本人の希望が完全にわかります。"
    },
    {
      "en": "The expected losses are one minus p times C w for comfort, p times C w for leaving, and C q for asking.",
      "ja": "期待損失は、慰めると (1 − p) × C_w、そっとしておくと p × C_w、尋ねると C_q です。"
    },
    {
      "en": "These are specified abstract costs, not measured human preferences or harms.",
      "ja": "これらはモデルで設定した抽象的な費用です。人の選好や被害の大きさを実測した値ではありません。"
    }
  ],
  "6": [
    {
      "en": "Let's now look at the main result.",
      "ja": "ここで、主要な結果を見てみましょう。"
    },
    {
      "en": "For any allowed p below one, perfect recognition coexists with a positive error rate for the best direct action.",
      "ja": "対象範囲のどの p でも、p が 1 未満なら、感情を完全に認識して最善の直接行動を選んでも誤りが生じる確率は正です。"
    },
    {
      "en": "That error is one minus p. Knowing the distribution exactly does not identify the current draw when the distribution is non-degenerate.",
      "ja": "誤りの確率は 1 − p です。両方の希望が起こり得る限り、分布を正確に知っていても、今回はどちらかを特定できません。"
    },
    {
      "en": "At p equal to one, the residual error disappears.",
      "ja": "p が 1 になると、この誤りはなくなります。"
    },
    {
      "en": "The conclusion follows from the specified information restriction. It does not tell us how often such uncertainty remains in real human interactions.",
      "ja": "この結論は、利用できる情報に設けた制約から導かれます。実際の対人場面でこうした不確実性が残る頻度はわかりません。"
    }
  ],
  "7": [
    {
      "en": "Below the line, ASK has lower expected loss. On the line, the paths tie. Above the line, direct action has lower loss.",
      "ja": "線より下では ASK の期待損失が小さく、線上では両者が同じで、線より上では直接行動の期待損失が小さくなります。"
    }
  ],
  "8": [
    {
      "en": "Take the paper’s illustrative setting where p is zero point seven. The best direct normalized loss is zero point three.",
      "ja": "論文で例に挙げた p = 0.7 の場合を考えます。最善の直接行動の正規化損失は 0.3 です。"
    },
    {
      "en": "At query cost zero point one, asking is better. At zero point three, asking and comfort tie. Above that cost, direct action is better.",
      "ja": "質問費用が 0.1 なら尋ねる方が有利です。0.3 なら尋ねても慰めても同じで、それを超えると直接行動が有利です。"
    },
    {
      "en": "Changing the cost can change the decision even when the preference probability stays fixed. These values are not calibrated human costs.",
      "ja": "希望の確率が同じでも、費用が変わると判断も変わり得ます。これらの費用は人のデータに合わせて調整した値ではありません。"
    }
  ],
  "9": [
    {
      "en": "Next, let's see how we verified these results through simulation.",
      "ja": "次に、シミュレーションによる検証を見てみましょう。"
    },
    {
      "en": "The saved Monte Carlo runs check that the implementation agrees with the analytical expectations.",
      "ja": "保存したモンテカルロ法の実行結果を使い、実装が解析的に求めた期待値と整合するかを確認します。"
    },
    {
      "en": "Each run has two hundred thirty-one conditions and one hundred twenty thousand interactions per condition.",
      "ja": "各実行では 231 条件を設定し、条件ごとに 12 万回のやり取りをシミュレーションしました。"
    },
    {
      "en": "The displayed maximum errors are below the frozen zero point zero zero five tolerance. All four saved runs pass the specified checks.",
      "ja": "表示した最大誤差はいずれも事前に固定した許容値 0.005 未満です。保存した 4 回の実行はすべて所定の検査に合格しました。"
    },
    {
      "en": "P4 selects the analytical minimum by definition. Simulation does not discover that minimum, and it does not test the model against people.",
      "ja": "P4 は定義上、解析的に求めた最小値を選びます。シミュレーションで最小値を発見したわけでも、人を対象に検証したわけでもありません。"
    }
  ],
  "10": [
    {
      "en": "R1 keeps symmetric losses but makes clarification imperfect. The agent follows the response directly.",
      "ja": "R1 では損失の対称性を保ち、尋ねても正しい回答が得られるとは限らないとします。エージェントは回答にそのまま従います。"
    },
    {
      "en": "If response correctness is r, asking adds both query cost and residual mismatch loss. Its strict boundary is rho less than r minus p.",
      "ja": "回答が正しい確率を r とすると、質問費用に加えて不一致による損失も残ります。尋ねる方が厳密に有利な条件は ρ < r − p です。"
    },
    {
      "en": "The primary model returns at r equal to one. When r is no greater than p, this asking path has no strict advantage.",
      "ja": "r = 1 で基本モデルに戻ります。r が p 以下なら、この方法で尋ねる方が厳密に有利になることはありません。"
    },
    {
      "en": "This does not establish the optimal value of information for an agent that combines answers with a prior.",
      "ja": "回答と事前分布を組み合わせるエージェントにとって、情報の価値が最適な判断のもとでいくらになるかは示していません。"
    }
  ],
  "11": [
    {
      "en": "The primary model gives both mismatch directions the same cost. R2 relaxes only this symmetry and keeps clarification perfect.",
      "ja": "基本モデルでは、どちらの方向の不一致にも同じ費用を設定します。R2 ではこの対称性だけを外し、尋ねれば希望が完全にわかるとします。"
    },
    {
      "en": "C U C is the cost of offering comfort when leaving is desired. C U L is the cost of leaving when comfort is desired.",
      "ja": "C_UC はそっとしてほしい人を慰める費用、C_UL は慰めてほしい人をそっとしておく費用です。"
    },
    {
      "en": "Consider the hypothetical example on the right. Comfort is desired with probability zero point eight. The two mismatch costs are ten and one.",
      "ja": "右の仮想例を見てください。慰めてほしい確率は 0.8 で、二つの不一致費用はそれぞれ 10 と 1 です。"
    },
    {
      "en": "Offering comfort has expected loss two. Leaving has expected loss zero point eight. So the most probable desire does not give the lowest-loss direct action.",
      "ja": "慰めると期待損失は 2、そっとしておくと 0.8 です。最も望まれやすい介入を選んでも、直接行動の期待損失は最小になりません。"
    },
    {
      "en": "Perfect clarification is strictly better when its cost is below the smaller of these two direct losses. At equality, the best direct action and ASK tie.",
      "ja": "質問費用が二つの直接行動の期待損失の小さい方を下回れば、尋ねる方が厳密に有利です。等しければ最善の直接行動と ASK は同率です。"
    },
    {
      "en": "Equal mismatch costs recover the primary model, including its ties. This is a standard expected-loss consequence, not a new general decision rule.",
      "ja": "不一致費用が等しければ、同率の場合も含めて基本モデルに戻ります。これは期待損失から導かれる標準的な結果で、新しい一般則ではありません。"
    },
    {
      "en": "These costs are illustrative, not estimates from people. R2 is separate from the imperfect-response analysis; we do not combine their boundaries.",
      "ja": "費用は例示用で、人のデータから推定した値ではありません。R2 は回答が不完全な場合の分析とは別に扱い、二つの境界は組み合わせません。"
    }
  ],
  "12": [
    {
      "en": "So, what does this mean for Physical AI?",
      "ja": "では、これはPhysical AIにとって何を意味するのでしょうか。"
    },
    {
      "en": "These results depend on the information and loss model. We consider two interventions, one decision, and a desire that does not change during the interaction.",
      "ja": "結果は情報と損失のモデルに依存します。介入は二択、意思決定は一度で、やり取りの間に本人の希望は変わらないとします。"
    },
    {
      "en": "Context, history, and person-specific information may reduce uncertainty in practice. We do not measure that reduction here.",
      "ja": "実際には、状況や過去の経緯、個人に関する情報が不確実性を減らすかもしれません。ここでは減少の程度を測っていません。"
    },
    {
      "en": "There are no human participants, robot experiments, or language-model evaluations.",
      "ja": "人を対象とした研究、ロボットを使った実験、言語モデルの評価は行っていません。"
    },
    {
      "en": "Matching a desired intervention also does not, by itself, establish safety, ethical acceptability, or clinical benefit.",
      "ja": "本人が望む介入と一致しただけでは、安全性や倫理的な妥当性、臨床上の有益性は保証されません。"
    }
  ],
  "13": [
    {
      "en": "The next step is to measure whether desired-intervention uncertainty remains after conditioning on affect, context, and person-specific information.",
      "ja": "次の課題は、感情、状況、個人に関する情報を考慮した後も、本人が望む介入に不確実性が残るかを測ることです。"
    },
    {
      "en": "Repeated measures could distinguish variation within a person from variation between people.",
      "ja": "同じ人について繰り返し測定すれば、一人の中での変動と、人と人との違いを区別できるかもしれません。"
    },
    {
      "en": "Later human-agent studies could test clarification under realistic costs. These are proposed research questions; they were not answered by this model.",
      "ja": "将来は、人とエージェントの実験で現実的な費用のもとでの質問の効果を検証できます。これらは今回のモデルでは未解決の研究課題です。"
    }
  ],
  "14": [
    {
      "en": "Let me conclude with one key message.",
      "ja": "最後に、一つだけお伝えしたいことがあります。"
    },
    {
      "en": "Perfect affect recognition does not guarantee correct intervention.",
      "ja": "感情を完全に認識できても、正しく介入できるとは限りません。"
    },
    {
      "en": "Perfect affect recognition need not identify the current desired intervention.",
      "ja": "感情を完全に認識できても、本人が今望む介入を特定できるとは限りません。"
    },
    {
      "en": "Clarification depends on residual intervention risk and its cost. Response reliability and asymmetric costs change the comparison in the two separate extensions.",
      "ja": "尋ねるかどうかは、介入を誤るリスクと質問費用によります。二つの拡張では、回答の信頼性と費用の非対称性がそれぞれ比較を変えます。"
    },
    {
      "en": "These are applications of established decision theory. Empirical prevalence and practical effectiveness remain open questions. Thank you.",
      "ja": "以上は既存の意思決定理論の応用です。実際にどの程度起こるか、実用上有効かは今後の課題です。ご清聴ありがとうございました。"
    }
  ],
  "15": [
    {
      "en": "This page is for questions about policies and ties. P1 and P2 coincide in expected loss because of the restricted domain and absence of current-desire information.",
      "ja": "方策と同率に関する補足です。p の範囲を限定し、今の希望を示す情報がないため、P1 と P2 の期待損失は一致します。"
    },
    {
      "en": "At one half, both direct actions minimize direct loss. We retain complete minimizing sets; execution uses comfort, then leave, then ask as its priority.",
      "ja": "p = 0.5 では両方の直接行動が最小です。最小となる選択肢をすべて残し、実行時は慰める、そっとしておく、尋ねるの順で優先します。"
    },
    {
      "en": "P4’s minimum follows from its definition.",
      "ja": "P4 が最小値を取ることは、その定義から導かれます。"
    }
  ],
  "16": [
    {
      "en": "This table preserves the saved run identities and displayed errors. Policies share draws within a condition, so their records are not independent replications.",
      "ja": "表には保存した実行の識別情報と誤差を示しています。同じ条件では各方策が同じ乱数標本を使うため、方策別の記録は独立した反復ではありません。"
    },
    {
      "en": "The earlier one hundred thousand interaction design retains its third verification run’s SC2 failure.",
      "ja": "以前の 10 万回の設計では、検証の 3 回目に SC2 を満たさなかった結果も記録に残しています。"
    },
    {
      "en": "The later sample size was set prospectively, with the same tolerance. Neither the passing checks nor pointwise precision intervals validate human assumptions.",
      "ja": "その後の標本数は同じ許容値で事前に決めました。検査への合格も、個々の点での精度区間も、人に関する仮定の妥当性を裏づけません。"
    }
  ],
  "17": [
    {
      "en": "R1 specifies marginal response correctness and a fixed response-following rule, not a full conditional response model.",
      "ja": "R1 で指定するのは回答が正しい周辺確率と、回答に従う固定の規則です。条件付きの回答モデル全体は定めていません。"
    },
    {
      "en": "When reliability equals p and asking is free, there is a tie. When reliability is below p, direct action is strictly better even with free asking.",
      "ja": "信頼性が p と等しく質問が無料なら同率です。信頼性が p より低いと、質問が無料でも直接行動の方が厳密に有利です。"
    },
    {
      "en": "A posterior-based decoder is outside this comparison; its performance cannot be inferred from these results.",
      "ja": "事後分布に基づいて行動を選ぶ方法は比較対象外です。その性能は今回の結果からは推定できません。"
    }
  ],
  "18": [
    {
      "en": "The direct-action threshold depends on the ratio of mismatch costs. A strict leave region exists in the allowed domain only when unwanted comfort costs more.",
      "ja": "直接行動の境界は不一致費用の比で決まります。そっとしておく方が厳密に有利な領域があるのは、望まれない慰めの費用が高い場合だけです。"
    },
    {
      "en": "A direct-action tie becomes a three-way tie only when the clarification cost equals that common direct loss.",
      "ja": "二つの直接行動が同率のとき、質問費用がその共通の期待損失と等しい場合に限り、三つの選択肢が同率になります。"
    },
    {
      "en": "Equal costs recover the primary model and its ties. At p equal to one, free clarification only ties with comfort.",
      "ja": "費用が等しければ同率の場合も含めて基本モデルに戻ります。p = 1 では、無料で尋ねても慰める場合と同率にとどまります。"
    }
  ],
  "19": [
    {
      "en": "This page summarizes the paper’s positioning, not a new literature audit. Information value, dialogue decisions, reject options, and partial observability are established ideas.",
      "ja": "論文の位置づけをまとめたもので、新たな文献調査ではありません。情報価値、対話での意思決定、棄却選択肢、部分観測性は既存の概念です。"
    },
    {
      "en": "Our model specializes their information distinction to recognized affect and a still-latent current desired intervention.",
      "ja": "本モデルではこの情報の区別を、認識できた感情と、まだ観測できない本人の現在の希望に当てはめています。"
    },
    {
      "en": "We do not claim a new general threshold or absence of equivalent formulations.",
      "ja": "新しい一般的な閾値を発見したとも、同等の定式化が存在しないとも主張していません。"
    }
  ],
  "20": [
    {
      "en": "The mathematical model does not establish how much residual uncertainty exists after realistic information is considered.",
      "ja": "現実に得られる情報を考慮した後に、どれほど不確実性が残るかは、この数理モデルからはわかりません。"
    },
    {
      "en": "Support research motivates separating desire from provision, but does not calibrate our binary variable or costs.",
      "ja": "支援に関する研究は、望む支援と実際に受ける支援を区別する動機になりますが、本モデルの二値変数や費用の値を決める根拠にはなりません。"
    },
    {
      "en": "Repeated measures and later interaction studies would be needed. Asking may also change what a person wants, a process excluded by the fixed-desire assumption.",
      "ja": "反復測定とその後の対話実験が必要です。尋ねることで本人の希望が変わる可能性もありますが、希望を固定する仮定では扱えません。"
    }
  ]
};
