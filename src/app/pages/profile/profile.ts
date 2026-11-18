import { Component } from '@angular/core';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { ActionButton } from '../../components/ui/action-button/action-button';
import { CompanyCard } from '../../components/ui/company-card/company-card';
import { companies } from '../../data/companies';

interface ProfileDetails {
  username: string;
  email: string;
  phoneNumber: string;
}

@Component({
  imports: [CompanyCard, ActionButton, NzAvatarModule],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  readonly ownedCompanies = companies.filter((company) => ['patagonia', 'osprey'].includes(company.id));

  readonly profile: ProfileDetails = {
    username: 'Giorgi Ghvedashvili',
    email: 'Ghvedashvili1997@gmail.com',
    phoneNumber: 'Not provided',
  };
}
