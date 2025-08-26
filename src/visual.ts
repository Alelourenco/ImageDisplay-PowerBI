"use strict";

import powerbi from "powerbi-visuals-api";
import { FormattingSettingsService } from "powerbi-visuals-utils-formattingmodel";
import "./../style/visual.less";

import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import IVisual = powerbi.extensibility.visual.IVisual;

import { VisualFormattingSettingsModel } from "./settings";

export class Visual implements IVisual {
    private target: HTMLElement;
    private imageElement: HTMLImageElement;
    private formattingSettings: VisualFormattingSettingsModel;
    private formattingSettingsService: FormattingSettingsService;
    private currentImageUrl: string | null = null;

    constructor(options: VisualConstructorOptions) {
        this.formattingSettingsService = new FormattingSettingsService();
        this.target = options.element;
        
        // Configure target element
        this.target.style.cursor = "default";
        
        // Create and configure image element
        this.imageElement = document.createElement("img");
        this.imageElement.style.cssText = `
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: none;
            user-select: none;
            pointer-events: none;
            cursor: default;
        `;
        this.imageElement.alt = "Visual Image";
        
        // Add error handling
        this.imageElement.onerror = () => {
            this.imageElement.style.display = "none";
        };

        this.target.appendChild(this.imageElement);
    }

    public update(options: VisualUpdateOptions) {
        // Early exit if no data
        if (!options.dataViews || !options.dataViews[0]) {
            this.hideImage();
            return;
        }

        const dataView = options.dataViews[0];
        this.formattingSettings = this.formattingSettingsService.populateFormattingSettingsModel(VisualFormattingSettingsModel, dataView);

        // Early exit if no categorical data
        if (!dataView.categorical || !dataView.categorical.categories || !dataView.categorical.categories[0]) {
            this.hideImage();
            return;
        }

        const categories = dataView.categorical.categories[0];
        
        // Early exit if no values
        if (!categories.values || categories.values.length === 0) {
            this.hideImage();
            return;
        }

        const imageUrl = categories.values[0] as string;
        
        // Only update if URL changed (performance optimization)
        if (imageUrl && imageUrl !== this.currentImageUrl) {
            this.currentImageUrl = imageUrl;
            this.showImage(imageUrl);
        } else if (!imageUrl) {
            this.hideImage();
        }
    }

    private showImage(url: string): void {
        this.imageElement.src = url;
        this.imageElement.style.display = "block";
    }

    private hideImage(): void {
        this.imageElement.style.display = "none";
        this.currentImageUrl = null;
    }

    /**
     * Returns properties pane formatting model content hierarchies, properties and latest formatting values, Then populate properties pane.
     * This method is called once every time we open properties pane or when the user edit any format property. 
     */
    public getFormattingModel(): powerbi.visuals.FormattingModel {
        return this.formattingSettingsService.buildFormattingModel(this.formattingSettings);
    }
}