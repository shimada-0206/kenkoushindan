$(document).ready(function() {

    // ------------------------------------
    // 「チェックする」ボタンの処理
    // ------------------------------------
    $('#submit-quiz').on('click', function() {
        
        let totalScore = 0;
        let allAnswered = true;
        let finalMessage = "";
        const numQuestions = 10;
        
        for (let i = 1; i <= numQuestions; i++) {
            const $checkedInput = $(`input[name="q${i}"]:checked`);
            
            if ($checkedInput.length === 0) {
                 allAnswered = false;
            }
            
            const score = parseInt($checkedInput.val()) || 0;
            totalScore += score; 
        }
        
        if (!allAnswered) {
            alert('すべての質問に回答してください。');
            $('#results').addClass('hidden');
            return;
        }

        // 合計点に基づいた最終結果の判定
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
    // 「リセット」ボタンの処理 (新規)
    // ------------------------------------
    $('#reset-quiz').on('click', function() {
        // 1. ラジオボタンの選択をすべて解除
        $('#quiz-form input[type="radio"]').prop('checked', false);

        // 2. 結果表示エリアを非表示にする
        $('#results').addClass('hidden');

        // 3. フォームの無効化を解除し、ボタンを元に戻す
        $('#quiz-form input').prop('disabled', false);
        $('#submit-quiz').prop('disabled', false).text('健診準備度をチェックする');

        // 4. アンケート上部までスクロールを戻す
        $('html, body').animate({
            scrollTop: 0
        }, 300);
    });
});