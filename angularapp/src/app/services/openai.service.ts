// import { Injectable } from '@angular/core';
// import { HttpClient, HttpHeaders } from '@angular/common/http';

// @Injectable({
//   providedIn: 'root'
// })
// export class OpenaiService {
//   private apiUrl = "https://api.openai.com/v1/chat/completions";
//   private apiKey = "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";

//   constructor(private http: HttpClient) {}

//   getBotResponse(message: string) {
//     const headers = new HttpHeaders({
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${this.apiKey}`
//     });

//     const body = {
//       model: 'gpt-4o',
//       messages: [{ role: 'user', content: message }]
//     };

//     return this.http.post(this.apiUrl, body, { headers });
//   }
// }