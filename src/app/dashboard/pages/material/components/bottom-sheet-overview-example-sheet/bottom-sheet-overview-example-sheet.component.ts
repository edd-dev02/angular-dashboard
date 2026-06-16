import { Component, inject } from '@angular/core';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';
import {MatListModule} from '@angular/material/list';

@Component({
  selector: 'app-bottom-sheet-overview-example-sheet',
  imports: [MatListModule],
  templateUrl: './bottom-sheet-overview-example-sheet.component.html',
  styleUrl: './bottom-sheet-overview-example-sheet.component.css',
})
export class BottomSheetOverviewExampleSheet {

  private _bottomSheetRef =
    inject<MatBottomSheetRef<BottomSheetOverviewExampleSheet>>(MatBottomSheetRef);

  openLink(event: MouseEvent): void {
    this._bottomSheetRef.dismiss();
    event.preventDefault();
  }

}
