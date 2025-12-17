import { computed, signal, Input, Output, EventEmitter, Component } from '@angular/core';

import { DUMMY_USERS } from '../dummy-users';
import { CardComponent } from "../shared/card/card.component";
interface User
{
    id:string;
   avatar:string;
   name:string;
}
const randindex=Math.floor(Math.random()*DUMMY_USERS.length);
@Component({
  selector: 'app-user',
  standalone: false,
  //imports: [CardComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})

// type User={

//     id:string;
//     avatar:string;
//     name:string;
// }


export class UserComponent {

  @Input({required:true}) user!: User;
  @Input({required:true}) selected!:boolean;
  @Output() select=new EventEmitter<string>();

  // selectedUser= signal(DUMMY_USERS[randindex]);
  // imagePath=computed(()=>'assets/users/' + this.selectedUser().avatar)

  get imagePath()
  {
    return 'assets/users/' + this.user.avatar;
  }

  onSelectUser()
  {
    this.select.emit(this.user.id);
    // const randindex=Math.floor(Math.random()*DUMMY_USERS.length);
    // this.selectedUser.set(DUMMY_USERS[randindex]);
    //this.selectedUser= DUMMY_USERS[randindex];
  }

}
