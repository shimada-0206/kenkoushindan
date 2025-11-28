$(document).ready(function() {

    // 質問のテキストデータをJavaScript内で定義 (変更なし)
    const questionTexts = {
        q1: "Q1. 健診前10時間以上の絶食・絶飲（水以外）を守っていますか？",
        q2: "Q2. 健診前日は飲酒を控えましたか？",
        q3: "Q3. 健診前日は十分な睡眠（7時間程度）を取りましたか？",
        q4: "Q4. 健診当日の服薬・サプリメントについて、医師の指示を確認しましたか？",
        q5: "Q5. 健診前日は激しい運動を控えましたか？",
        q6: "Q6. 問診票や保険証などの必要書類を全て揃えましたか？",
        q7: "Q7. 過去の健診結果で指摘された異常値を把握していますか？",
        q8: "Q8. 健診に適した脱ぎ着しやすい服装で来ましたか？",
        q9: "Q9. 今回の健診で受ける予定の検査項目を理解していますか？",
        q10: "Q10. 健診を「自分の健康を見直す機会」として捉えていますか？"
    };
    
    // ⬇️ 質問ごとの点数に応じたアドバイスを追加 ⬇️
    const adviceTexts = {
        // 絶食/絶飲
        q1: {
            5: "水以外の摂取は血糖値や脂質の検査結果に影響する可能性があります。再検査になる場合があるため、健診機関に必ず相談してください。",
            0: "食事やジュースを摂った場合、正確な検査結果は得られません。健診を**延期または中止**し、改めて予約を取り直すことを強く推奨します。"
        },
        // 飲酒
        q2: {
            5: "少量の飲酒でも肝機能や中性脂肪の値に影響が出ることがあります。できる限り控えるのが理想です。",
            0: "多量の飲酒は肝機能検査や尿酸値に影響し、正確な診断の妨げになります。数日後に再検査が必要になる可能性が高いです。"
        },
        // 睡眠
        q3: {
            5: "寝不足は血圧や心拍数を変動させる可能性があります。健診直前は安静を心がけてください。",
            0: "極度の寝不足は正確な血圧や心電図検査の妨げになります。体調を整えてから受診しましょう。"
        },
        // 服薬・サプリ
        q4: {
            5: "指示がないサプリメントは中止するのが一般的ですが、自己判断は避けましょう。服用した薬があれば、健診時に必ず医師に伝えてください。",
            0: "医師の指示なしに服薬を続けた場合、検査結果が正確に出ない可能性があります。指示に従い、健診機関に報告してください。"
        },
        // 運動
        q5: {
            5: "通常の運動量であれば大きな問題はありませんが、激しい運動は一時的に肝機能や血糖値に影響することがあります。",
            0: "激しい運動は筋肉酵素（CKなど）を上昇させ、異常値と誤認される可能性があります。前日は安静にしましょう。"
        },
        // 書類
        q6: {
            5: "未記入箇所があると受付に時間がかかります。移動中などに漏れなく記入しましょう。",
            0: "書類の一部がないと、検査が受けられない場合があります。すぐに探すか、健診機関に連絡してください。"
        },
        // 過去の異常値
        q7: {
            5: "詳細まで覚えていないと、医師が適切なアドバイスを行うのが難しくなります。結果を持参するか、メモを用意しましょう。",
            0: "過去の履歴を把握することは、病気の早期発見に不可欠です。健診機関に問い合わせるなどして確認しましょう。"
        },
        // 服装
        q8: {
            5: "着脱に時間がかかる服装は、健診の妨げになります。検査の流れをスムーズにするため、控えましょう。",
            0: "検査の妨げになる服装の場合、正確な検査ができなかったり、着替えが必要になったりします。"
        },
        // 検査項目
        q9: {
            5: "主な項目だけでなく、オプション検査なども含めて把握しましょう。質問の準備をしておくと有益です。",
            0: "検査内容を理解することで、健診の目的を正しく認識できます。パンフレットなどを再読しましょう。"
        },
        // 姿勢
        q10: {
            5: "義務感だけでなく、健康を維持するための積極的な姿勢が大切です。結果を受け止める準備をしましょう。",
            0: "健診は「通過儀礼」ではありません。健康を見直す最大の機会として、真剣に結果に向き合いましょう。"
        }
    };
    
    // ------------------------------------
    // 「チェックする」ボタンの処理
    // ------------------------------------
    $('#submit-quiz').on('click', function() {
        
        let totalScore = 0;
        let allAnswered = true;
        let finalMessage = "";
        const numQuestions = 10;
        const warningQuestions = []; 
        
        for (let i = 1; i <= numQuestions; i++) {
            const questionName = `q${i}`;
            const $checkedInput = $(`input[name="${questionName}"]:checked`);
            
            if ($checkedInput.length === 0) {
                 allAnswered = false;
            }
            
            const score = parseInt($checkedInput.val()) || 0;
            totalScore += score; 

            // 点数が5点以下の場合、配列に格納
            if (score <= 5) {
                const selectedAnswerText = $checkedInput.next('span').text();
                
                // ⬇️ ここで点数に応じたアドバイスを取得 ⬇️
                const specificAdvice = adviceTexts[questionName][score];

                warningQuestions.push({
                    name: questionTexts[questionName],
                    score: score,
                    answer: selectedAnswerText,
                    advice: specificAdvice // アドバイスを追加
                });
            }
        }
        
        if (!allAnswered) {
            alert('すべての質問に回答してください。');
            $('#results').addClass('hidden');
            return;
        }

        // (中略：合計点に基づいた最終結果の判定ロジックは変更なし)
        if (totalScore >= 90) {
            finalMessage = "🥇 **【準備万端！パーフェクト】** 素晴らしい！健診の正確性を高めるための準備が完璧です。この高い意識を維持して、安心して健診に臨んでください。";
        } 
        else if (totalScore >= 70) {
            finalMessage = "🌟 **【概ね良好】** 必要最低限の準備はできていますが、正確な健診結果を得るために、重要な注意点を見落としていないか最終チェックをしましょう。";
        } 
        else if (totalScore >= 40) {
            finalMessage = "⚠️ **【要注意、要確認】** 結果の正確性に影響する項目で準備不足が見られます。健診前に、絶食や服薬などの指示をもう一度確認し、可能な限り改善することをお勧めします。";
        } 
        else { 
            finalMessage = "🚨 **【緊急見直しが必要】** 健診結果が不正確になる可能性が高いです。特に絶食・飲酒・服薬の指示を確認し、正確な診断のため健診日を変更することも含めて検討してください。";
        }


        // --- 準備不足項目の表示ロジック ---
        let detailHtml = '';
        if (warningQuestions.length > 0) {
            detailHtml += '<h4>⚠️ 見直しが必要な項目 (' + warningQuestions.length + '件)</h4>';
            detailHtml += '<ul class="warning-list">';
            warningQuestions.forEach(item => {
                detailHtml += `<li><strong>${item.name}</strong><br><span class="low-score-detail">あなたの回答: 「${item.answer}」</span>`;
                
                // ⬇️ ここで具体的なアドバイスを表示 ⬇️
                detailHtml += `<p class="specific-advice-text">${item.advice}</p></li>`;
            });
            detailHtml += '</ul>';
            $('#warning-details-container').html(detailHtml).removeClass('hidden');
            
        } else {
            $('#warning-details-container').addClass('hidden');
        }

        // 結果の表示
        $('#final-result-message').html(finalMessage);
        $('#results').removeClass('hidden');

        // フォームとボタンの無効化
        $('#quiz-form input').prop('disabled', true);
        $('#submit-quiz').prop('disabled', true).text('チェック完了');
        
        $('html, body').animate({
            scrollTop: $('#results').offset().top
        }, 500);
    });

    // ------------------------------------
    // 「リセット」ボタンの処理 (変更なし)
    // ------------------------------------
    $('#reset-quiz').on('click', function() {
        // 1. ラジオボタンの選択をすべて解除
        $('#quiz-form input[type="radio"]').prop('checked', false);

        // 2. 結果表示エリアと詳細を非表示にする
        $('#results').addClass('hidden');
        $('#warning-details-container').empty().addClass('hidden'); 

        // 3. フォームの無効化を解除し、ボタンを元に戻す
        $('#quiz-form input').prop('disabled', false);
        $('#submit-quiz').prop('disabled', false).text('健診準備度をチェックする');

        // 4. アンケート上部までスクロールを戻す
        $('html, body').animate({
            scrollTop: 0
        }, 300);
    });
});