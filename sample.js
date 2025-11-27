$(document).ready(function() {

    // 「健診準備度をチェックする」ボタンがクリックされたときの処理
    $('#submit-quiz').on('click', function() {
        
        let totalScore = 0;
        let allAnswered = true;
        let finalMessage = "";
        const numQuestions = 10;
        
        // ------------------------------------
        // 1. 各質問の回答（点数）を取得し、合計
        // ------------------------------------
        
        for (let i = 1; i <= numQuestions; i++) {
            const $checkedInput = $(`input[name="q${i}"]:checked`);
            
            if ($checkedInput.length === 0) {
                 allAnswered = false;
            }
            
            const score = parseInt($checkedInput.val()) || 0;
            totalScore += score; 
        }
        
        // ------------------------------------
        // 2. 未回答チェック
        // ------------------------------------
        if (!allAnswered) {
            alert('すべての質問に回答してください。');
            $('#results').addClass('hidden');
            return;
        }

        // ------------------------------------
        // 3. 合計点に基づいた最終結果の判定 (100点満点)
        // ------------------------------------
        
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

        // ------------------------------------
        // 4. 結果の表示（診断メッセージのみ）
        // ------------------------------------
        // 点数表示は行いません
        $('#final-result-message').html(finalMessage);

        $('#results').removeClass('hidden');

        // 結果エリアまでスムーズにスクロール
        $('html, body').animate({
            scrollTop: $('#results').offset().top
        }, 500);

        // フォームを回答済みとして無効化する
        $('#quiz-form input').prop('disabled', true);
        $('#submit-quiz').prop('disabled', true).text('チェック完了');
    });
});