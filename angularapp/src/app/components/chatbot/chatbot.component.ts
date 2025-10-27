import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent {
  userInput = '';
  messages: { text: string, sender: string }[] = [];

  @Output() close = new EventEmitter<void>();

  popularQuestions: { question: string, answer: string }[] = [
    {
      question: 'How to apply for a farm loan?',
      answer: 'You can apply for a farm loan under the "Smart Agriculture Scheme" by visiting the Loan section in your dashboard.'
    },
    {
      question: 'What subsidies are available?',
      answer: 'Subsidies are available for drip irrigation, solar pumps, and organic farming. Visit the Subsidy tab for details.'
    },
    {
      question: 'Tell me about crop insurance.',
      answer: 'Crop insurance is available for wheat, rice, and sugarcane. You can apply during the sowing season through the Insurance section.'
    },
    {
      question: 'What is the best time to sow wheat?',
      answer: 'The best time to sow wheat is between October and December, depending on your region and climate conditions.'
    },
    {
      question: 'How to check loan status?',
      answer: 'You can check your loan status in the "My Loans" section under your profile. It shows approval, disbursement, and repayment details.'
    }
  ];

  sendMessage() {
    if (this.userInput.trim()) {
      const userMessage = this.userInput;
      this.messages.push({ text: userMessage, sender: 'user' });

      const botReply = this.getManualReply(userMessage);
      this.messages.push({ text: botReply, sender: 'bot' });

      this.userInput = '';
    }
  }

  getManualReply(message: string): string {
    const lowerMsg = message.toLowerCase();

    if (lowerMsg.includes('loan')) {
      return 'You can apply for a farm loan under the "Smart Agriculture Scheme". Please visit the Loan section.';
    } else if (lowerMsg.includes('subsidy')) {
      return 'Subsidies are available for drip irrigation and solar pumps. Check the Subsidy tab for eligibility.';
    } else if (lowerMsg.includes('crop')) {
      return 'Crop insurance is available for wheat, rice, and sugarcane. You can apply during the sowing season.';
    } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
      return 'Hello! How can I assist you with your farm finance needs today?';
    } else if (lowerMsg.includes('sow') || lowerMsg.includes('season')) {
      return 'The best time to sow wheat is between October and December depending on your region.';
    } else if (lowerMsg.includes('status')) {
      return 'You can check your loan status in the "My Loans" section under your profile.';
    } else {
      return 'Sorry, I didn’t understand that. Please ask about loans, subsidies, or crop insurance.';
    }
  }

  handlePopularQuestion(question: string) {
    this.messages.push({ text: question, sender: 'user' });

    const matched = this.popularQuestions.find(q => q.question === question);
    const reply = matched ? matched.answer : 'Sorry, I don’t have an answer for that right now.';
    this.messages.push({ text: reply, sender: 'bot' });
  }

  closeChat() {
    this.close.emit();
  }
}