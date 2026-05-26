import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,

  imports: [FormsModule],

  templateUrl: './student.html',
  styleUrls: ['./student.css']
})

export class StudentComponent {

  imageUrl = "https://i.pinimg.com/originals/54/72/d1/5472d1b09d3d724228109d381d617326.jpg";
  name = "Ashish";
  age = 22;


  message = "";

  showMessage() {
    this.message = "Button Clicked!";
  }

}