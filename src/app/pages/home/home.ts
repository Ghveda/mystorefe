import { Component } from '@angular/core';
import { AboutStore } from './about-store/about-store';
import { Hero } from './hero/hero';
import { CardSlider, type SliderItem } from '../../components/ui/card-slider/card-slider';
import { newCompanies, topCompanies, companyLogoUrl } from '../../data/companies';

@Component({
  imports: [Hero, CardSlider, AboutStore],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  readonly topCompanies: SliderItem[] = this.toSliderItems(topCompanies);
  readonly newCompanies: SliderItem[] = this.toSliderItems(newCompanies);

  private toSliderItems(items: typeof topCompanies): SliderItem[] {
    return items.map((company) => ({
      id: company.id,
      title: company.name,
      imageUrl: companyLogoUrl(company.domain),
      imageAlt: `${company.name} logo`,
      link: `/company/${company.id}`,
    }));
  }
}
