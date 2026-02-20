/* eslint-disable @typescript-eslint/no-empty-object-type */
import "react";

type MdBaseProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

declare module "react" {
    namespace JSX {
        interface IntrinsicElements {
            "md-filled-button": MdBaseProps & {
                type?: string;
                disabled?: boolean;
                href?: string;
            };
            "md-outlined-button": MdBaseProps & {
                type?: string;
                disabled?: boolean;
                href?: string;
            };
            "md-text-button": MdBaseProps & {
                type?: string;
                disabled?: boolean;
            };
            "md-icon-button": MdBaseProps & {
                disabled?: boolean;
            };
            "md-outlined-text-field": MdBaseProps & {
                label?: string;
                value?: string;
                type?: string;
                placeholder?: string;
                required?: boolean;
                disabled?: boolean;
                "supporting-text"?: string;
                error?: boolean;
                "error-text"?: string;
                min?: string;
            };
            "md-icon": MdBaseProps;
            "md-dialog": MdBaseProps & {
                open?: boolean;
            };
            "md-circular-progress": MdBaseProps & {
                indeterminate?: boolean;
                value?: number;
            };
            "md-linear-progress": MdBaseProps & {
                indeterminate?: boolean;
                value?: number;
            };
            "md-assist-chip": MdBaseProps & {
                label?: string;
                elevated?: boolean;
            };
        }
    }
}
