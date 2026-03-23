document.addEventListener('DOMContentLoaded', () => {
    // Set Current Year in Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// Total steps in the quiz (excluding the final result step)
const totalSteps = 3;

/**
 * Handle progression to the next step
 * @param {number} currentStepIndex 
 */
function nextStep(currentStepIndex) {
    // Hide current step
    document.getElementById(`step-${currentStepIndex}`).classList.remove('active');
    
    // Calculate and show next step
    const nextStepIndex = currentStepIndex + 1;
    document.getElementById(`step-${nextStepIndex}`).classList.add('active');
    
    // Update progress text
    document.getElementById('current-step').textContent = nextStepIndex;
    
    // Update progress bar width
    const progressPercentage = (currentStepIndex / totalSteps) * 100;
    document.getElementById('progress-bar').style.width = `${progressPercentage}%`;
}

/**
 * Handle the final step completion
 */
function finishQuiz() {
    // Hide the last question step (step 3)
    document.getElementById(`step-${totalSteps}`).classList.remove('active');
    
    // Show the final success step
    document.getElementById('step-final').classList.add('active');
    
    // Complete the progress bar
    document.getElementById('progress-bar').style.width = '100%';
    
    // We update the text to show completion
    document.querySelector('.progress-text').innerHTML = '<span class="text-green">Avaliação Concluída!</span>';
}
